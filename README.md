# ECL App Creador

Portal para creadores de puntos de acopio en EmergenciasChile. Se integra con la API `ecl-api` y con los otros frontends (admin y voluntario).

## Requisitos rápidos

- Node.js 18+, npm 8+
- Variables de entorno (`.env`) con `VITE_API_BASE_URL`, `APP_MODE`, `VITE_LOG_LEVEL`, etc.
- API en ejecución y accesible mediante `VITE_API_BASE_URL`

## Flujo básico

1) Instala dependencias en `ecl-app-creador/ecl-app-creador-ui` con `npm install`.
2) Configura `.env` en la raíz de `ecl-app-creador` o usa `docker-compose.yml` con `APP_MODE` para alternar dev (`vite dev`) y prod (build + nginx).
3) Ejecuta en desarrollo: `npm run dev -- --host --port 4202` (desde `ecl-app-creador-ui`).
4) Ejecuta en contenedor: `docker compose up -d` (desde `ecl-architecture` o `ecl-app-creador` según tu setup).

## Docker

- `docker-compose.yml` soporta `APP_MODE` (`build-stage` para dev con Vite, `production-stage` para build + nginx).
- Variables `VITE_*` se inyectan al build y runtime para logging y rutas.

## Documentación completa

- Guía general y flujos: [`ecl-docs/docs-ecl-app-creador`](https://gitlab.com/dci-project/tis-dci/proyectos/2025-2s/emergenciaschile/ecl-doc/-/tree/main/docs-ecl-app-creador)
- API: [`ecl-docs/docs-ecl-api`](https://gitlab.com/dci-project/tis-dci/proyectos/2025-2s/emergenciaschile/ecl-doc/-/tree/main/docs-ecl-api)

Este README resume el uso básico. Refiérete a [`ecl-docs`](https://gitlab.com/dci-project/tis-dci/proyectos/2025-2s/emergenciaschile/ecl-doc) para instrucciones detalladas, diagramas y troubleshooting.
