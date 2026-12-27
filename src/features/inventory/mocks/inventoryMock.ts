import { seedProducts } from '../constants/inventoryConstants'
import type { Product, ProductFormValues } from '../types/inventory'

let memoryProducts: Product[] = [...seedProducts]

export const inventoryMock = {
  async list(): Promise<Product[]> {
    return [...memoryProducts]
  },

  async create(payload: ProductFormValues): Promise<Product> {
    const id = Math.max(...memoryProducts.map(p => p.id), 0) + 1
    const product: Product = {
      ...payload,
      id,
      name: payload.name.trim(),
      code:
        payload.tag === 'RFID'
          ? payload.code.trim()
          : payload.code.trim() || `CC-${String(id + 1000).padStart(5, '0')}`,
    }

    memoryProducts = [product, ...memoryProducts]
    return product
  },

  async update(id: number, payload: ProductFormValues): Promise<Product> {
    const existing = memoryProducts.find(p => p.id === id)
    const product: Product = {
      ...payload,
      id,
      name: payload.name.trim(),
      code:
        payload.tag === 'RFID'
          ? payload.code.trim()
          : existing?.tag === 'QR'
            ? existing.code
            : payload.code.trim() || `CC-${String(id + 1000).padStart(5, '0')}`,
    }

    memoryProducts = memoryProducts.map(p => (p.id === id ? product : p))
    return product
  },

  async delete(id: number): Promise<void> {
    memoryProducts = memoryProducts.filter(product => product.id !== id)
  },
}
