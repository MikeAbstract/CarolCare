import type { Product, StockState } from '../types/inventory'

export const stockState = (product: Product): StockState =>
  product.qty < product.optimal * 0.6
    ? 'Stock bajo'
    : product.qty > product.optimal * 1.25
      ? 'Exceso'
      : 'Óptimo'
