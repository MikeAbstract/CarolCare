# CarolCare · Inventario inteligente

Prototipo de panel web para la gestión de inventario de almacén: existencias, trazabilidad, clasificación ABC y monitoreo de condiciones. Desarrollado con React, TypeScript y Tailwind CSS.

> **Nota:** es una demostración exclusivamente de frontend. Utiliza datos de ejemplo, no tiene backend ni base de datos y los cambios se pierden al recargar la página. Las lecturas de sensores IoT y RFID son simuladas.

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

## Estructura principal

```text
├── src/
│   ├── App.tsx          # Componente principal e interfaz
│   ├── main.tsx         # Punto de entrada de React
│   ├── index.css        # Estilos globales y tema de Tailwind
│   └── vite-env.d.ts    # Tipos de Vite
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```
