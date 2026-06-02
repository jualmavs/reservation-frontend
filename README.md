# Reservation Frontend

Aplicación web en **Angular** para gestionar reservas: listado, creación y cancelación, con diseño en **dark mode** y notificaciones tipo toast.

## Stack tecnológico

| Tecnología | Versión / uso |
|------------|----------------|
| Angular | 21.x |
| TypeScript | 5.9.x |
| RxJS | Flujos asíncronos y HTTP |
| Angular Reactive Forms | Formulario de creación |
| Angular Signals | Estado local en componentes |
| pnpm | Gestor de paquetes |
| Vitest | Pruebas unitarias |

## Arquitectura

SPA **standalone** (sin NgModules) con enrutamiento lazy-friendly y separación por responsabilidades:

```text
Usuario
   │
   ▼
┌──────────────────┐
│  Components      │  UI, plantillas, estado local (signals)
└────────┬─────────┘
         ▼
┌──────────────────┐
│  Services        │  HTTP (ReservationService), toasts (ToastService)
└────────┬─────────┘
         ▼
┌──────────────────┐
│  Backend API     │  REST `/api/v1/reservations`
└──────────────────┘
```

### Principios aplicados

- **Componentes pequeños**: listado, formulario y toast con archivos `.ts`, `.html` y `.css` separados.
- **OnPush** y **signals** para rendimiento y estado predecible.
- **DTOs tipados** en `model/` alineados con el contrato del backend.
- **Manejo de errores HTTP** centralizado (`utils/http-error.util.ts`) y feedback con toasts.

## Estructura del proyecto

```text
reservation-frontend/
├── angular.json
├── package.json
├── src/
│   ├── main.ts
│   ├── styles.css              # Design tokens y tema dark global
│   ├── environments/
│   │   ├── environment.ts        # Producción
│   │   ├── environment.development.ts
│   │   └── environment.development.example.ts
│   └── app/
│       ├── app.ts / app.html / app.css   # Shell y layout
│       ├── app.routes.ts
│       ├── app.config.ts
│       ├── constants/            # Catálogo de servicios
│       ├── model/                # Interfaces y enums
│       ├── service/              # ReservationService, ToastService
│       ├── utils/
│       ├── toast/                # Componente toast global
│       ├── reservation-list/     # Tabla y cancelación
│       └── reservation-form/     # Formulario reactivo
└── public/
```

## Rutas

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/` | `ReservationList` | Tabla de reservas y cancelación |
| `/reservas/nueva` | `ReservationForm` | Alta de reserva |

## Requisitos previos

- **Node.js 20+** (recomendado LTS)
- **pnpm 9+** (definido en `packageManager`)
- **Backend** en ejecución ([reservation-backend](../reservation-backend))

## Configuración

### URL de la API

En desarrollo, `environment.development.ts` apunta por defecto a:

```typescript
apiUrl: 'http://localhost:8080'
```

Para valores locales no versionados, copia el ejemplo:

```bash
cp src/environments/environment.development.example.ts src/environments/environment.local.ts
```

Ajusta `apiUrl` en `environment.local.ts` (archivo ignorado por Git) y configúralo en `angular.json` si lo necesitas en tu entorno.

> **Importante:** no subas URLs internas, tokens ni claves en archivos trackeados por Git.

## Puesta en marcha

```bash
# Instalar dependencias
pnpm install

# Servidor de desarrollo (http://localhost:4200)
pnpm start
```

### Build de producción

```bash
pnpm run build
```

Los artefactos se generan en `dist/`.

## Pruebas

```bash
pnpm test
```

## Funcionalidades

- Listado de reservas con estados `ACTIVE` / `CANCELLED`
- Cancelación de reservas activas
- Formulario reactivo con validación obligatoria
- Selector de servicios predefinidos
- Toasts de error (y éxito) ante respuestas del API
- UI dark mode con glassmorphism y tipografía Outfit

## Backend relacionado

Los endpoints consumidos están documentados en **[reservation-backend](../reservation-backend)**.

## Licencia

Este proyecto se distribuye bajo la licencia **MIT**. Consulta el archivo [LICENSE](LICENSE) para más detalles.
