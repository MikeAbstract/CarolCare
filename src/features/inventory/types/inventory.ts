export const productTypes = ['Materia prima', 'En proceso', 'Terminado', 'Suministros'] as const

export type ProductType = (typeof productTypes)[number]
export type AbcClass = 'A' | 'B' | 'C'
export type TagType = 'QR' | 'RFID'
export type ReplenishmentModel = 'EOQ' | 'JIT'
export type StockState = 'Óptimo' | 'Stock bajo' | 'Exceso'

export interface Product {
  id: number
  name: string
  type: ProductType
  abc: AbcClass
  tag: TagType
  code: string
  qty: number
  optimal: number
  model: ReplenishmentModel
  location: string
  stage: number
  price: number
  supplier: string
}

export type ProductFormValues = Omit<Product, 'id'>
