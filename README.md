# CarolCare · Inventario inteligente

Prototipo de panel web para la gestión de inventario de almacén: existencias, trazabilidad, clasificación ABC y monitoreo de condiciones. Desarrollado con React, TypeScript y Tailwind CSS.

> **Estado:** aplicación frontend React. Puede usar datos de ejemplo o conectarse a la API backend; IoT y RFID siguen simulados.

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

## API backend

El backend ASP.NET Core 10 se mantiene en el repositorio [CarolCare Backend](https://github.com/juansteven-dev/CarolCare). Su README contiene los requisitos de SQL Server, configuración de cuentas y comandos de build y pruebas.

Para conectar este frontend, copia `.env.example` a `.env`, cambia `VITE_USE_MOCK_API` a `false` y conserva `VITE_API_BASE_URL=http://localhost:4000/api`. Inicia la API antes de arrancar Vite. Con `VITE_USE_MOCK_API=true`, la interfaz usa sus datos de demostración.

## Ejecutar frontend, API y base de datos con Docker

Esta es la forma recomendada para iniciar el proyecto completo desde un clon limpio. Se necesita Git y Docker Desktop con contenedores Linux habilitados. El repositorio backend debe quedar como carpeta hermana de este frontend:

```powershell
git clone https://github.com/MikeAbstract/CarolCare.git
git clone https://github.com/juansteven-dev/CarolCare.git CarolCare-Backend
cd CarolCare
Copy-Item .env.compose.example .env
docker compose up --build
```

En Bash, usa `cp .env.compose.example .env` en lugar de `Copy-Item`.

Abre `http://localhost:8080` e inicia sesión con los valores locales de `.env`: `admin.local@carolcare.test` y `CarolCareLocal2026!`. En el primer inicio, la API aplica las migraciones, crea el administrador y carga 10 productos de demostración. El volumen `carolcare-sql-data` conserva la base al detener los servicios con `docker compose down`; `docker compose down --volumes` la elimina y borra sus datos.

El frontend sirve la API mediante un proxy interno. Para que compañeros de la misma red entren desde otro equipo, comparte la dirección IP del equipo que ejecuta Docker, por ejemplo `http://192.168.1.20:8080`, y permite ese puerto en el firewall. SQL Server y la API no se publican directamente en la red. Las claves del archivo de ejemplo son solo para desarrollo local; cámbialas antes de alojar el sistema para otras personas.
