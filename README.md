# CarolCare · Inventario inteligente

Prototipo de panel web para la gestión de inventario de almacén: existencias, trazabilidad, clasificación ABC y monitoreo de condiciones. Desarrollado con React, TypeScript y Tailwind CSS.

> **Estado:** autenticación, sesiones y CRUD de inventario están implementados en el backend. El frontend usa datos de ejemplo por defecto y puede conectarse a la API; IoT y RFID siguen simulados.

## Funcionalidades

- **Dashboard:** total de unidades, valor del inventario (USD), alertas de reposición y sensores activos.
- **Gestión de productos:** registro, consulta de detalle y actualización.
- **Búsqueda y filtros:** por nombre, código, SKU o tipo de etiqueta, además de estado, clase ABC, etapa y proveedor.
- **Trazabilidad:** flujo por las etapas de Recepción, Almacenamiento, Distribución y Venta.
- **Etiquetas QR y RFID:** asignación de un identificador QR de ejemplo o ingreso manual del identificador RFID.
- **Clasificación ABC:** gráfico de distribución con filtrado interactivo.
- **Modelos de reposición:** cada producto se etiqueta como EOQ o JIT.
- **Proveedores:** listado con sus productos asociados.
- **Reportes:** exportación del inventario a CSV.
- **Diseño adaptable:** interfaz para escritorio y dispositivos móviles.

## Estado del stock

| Estado | Condición |
| --- | --- |
| Stock bajo | Cantidad inferior al 60 % del punto óptimo |
| Óptimo | Entre el 60 % y el 125 % del punto óptimo |
| Exceso | Cantidad superior al 125 % del punto óptimo |

El punto óptimo se define manualmente para cada producto; la aplicación no calcula la fórmula EOQ.

## Tecnologías

- React 19
- TypeScript 5.7
- Vite 8
- Tailwind CSS 4
- oxfmt (formato de código)

## Instalación

### Requisitos

- Node.js 20.19 o superior (en la rama 22, 22.12 o superior)
- npm (incluido con Node.js)

### Pasos

```bash
git clone https://github.com/TU-USUARIO/carolcare.git
cd carolcare
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:8443`. El puerto puede cambiarse mediante la variable de entorno `PORT`.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run format` | Formatea el código con oxfmt |
| `npm run typecheck` | Valida el código TypeScript, incluyendo la configuración de Vitest |

## Estructura principal

```text
├── src/
│   ├── app/App.tsx      # Componente principal e interfaz
│   ├── main.tsx         # Punto de entrada de React
│   ├── index.css        # Estilos globales y tema de Tailwind
│   └── vite-env.d.ts    # Tipos de Vite
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Backend en desarrollo

La API ASP.NET Core 10 está en `backend/CarolCare.Api` y usa EF Core con SQL Server. En Development usa la instancia local `localhost\SQLEXPRESS` y la base aislada `CarolCareAuthDev`; las migraciones se aplican al iniciar. El frontend puede apuntar a esta API con `VITE_USE_MOCK_API=false` y `VITE_API_BASE_URL=http://localhost:4000/api` (ya indicadas en `.env.example`). Copia ese archivo a `.env` antes de arrancar Vite. La pantalla de acceso permite crear cuentas `OPERATOR`.

Para crear el primer administrador en Development, establece `Auth__BootstrapAdmin__Name`, `Auth__BootstrapAdmin__Email` y `Auth__BootstrapAdmin__Password` en el entorno antes de iniciar la API. El backend crea esa cuenta solo cuando todavía no existe ningún `ADMIN`; el registro público sigue limitado a `OPERATOR`. Después de iniciar una vez, quita las variables de bootstrap.

```powershell
$env:Auth__BootstrapAdmin__Name = "Ana Morales"
$env:Auth__BootstrapAdmin__Email = "ana@carolcare.local"
$env:Auth__BootstrapAdmin__Password = Read-Host "Contraseña inicial"
dotnet run --project backend/CarolCare.Api/CarolCare.Api.csproj
Remove-Item Env:Auth__BootstrapAdmin__Name, Env:Auth__BootstrapAdmin__Email, Env:Auth__BootstrapAdmin__Password
```

```bash
dotnet build backend/CarolCare.sln
dotnet test backend/CarolCare.sln
dotnet run --project backend/CarolCare.Api/CarolCare.Api.csproj
```

El backend genera una clave JWT temporal si `Auth:SigningKey` no está configurada en Development. Fuera de Development se debe establecer `Auth__SigningKey` mediante configuración segura.

Endpoints disponibles: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/refresh`, `POST /api/auth/logout`, `GET /api/auth/sessions` y `GET /api/inventory`. Los endpoints `POST /api/inventory`, `PATCH /api/inventory/{id}` y `DELETE /api/inventory/{id}` requieren `ADMIN` o `WAREHOUSE_MANAGER`.
