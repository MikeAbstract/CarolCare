import { describe, expect, it } from 'vitest'
import { seedProducts } from './inventoryConstants'

describe('inventory demo products', () => {
  it('provides enough varied data to populate every inventory section', () => {
    expect(seedProducts.length).toBeGreaterThanOrEqual(10)
    expect(new Set(seedProducts.map(product => product.code)).size).toBe(seedProducts.length)
    expect(new Set(seedProducts.map(product => product.supplier)).size).toBeGreaterThanOrEqual(3)
    expect(new Set(seedProducts.map(product => product.model))).toEqual(new Set(['EOQ', 'JIT']))
    expect(new Set(seedProducts.map(product => product.abc))).toEqual(new Set(['A', 'B', 'C']))
    expect(new Set(seedProducts.map(product => product.stage))).toEqual(new Set([0, 1, 2, 3]))
  })
})
