import type { Product } from '../types/inventory'
import { stockState } from '../utils/stockState'

export const inventoryExportService = {
  exportCsv(products: Product[]): void {
    const cell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`
    const csv = [
      'Producto,Código,Categoría,ABC,Stock,Punto óptimo,Estado',
      ...products.map(p =>
        [p.name, p.code, p.type, p.abc, p.qty, p.optimal, stockState(p)].map(cell).join(','),
      ),
    ].join('\r\n')

    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'carolcare-inventario.csv'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  },
}
