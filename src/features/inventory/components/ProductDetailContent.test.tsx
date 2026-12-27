import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Product } from '../types/inventory'
import { ProductDetailContent } from './ProductDetailContent'

const product: Product = {
  id: 42,
  name: 'Guantes de nitrilo',
  type: 'Suministros',
  abc: 'A',
  tag: 'QR',
  code: 'CC-00042',
  qty: 120,
  optimal: 150,
  model: 'EOQ',
  location: 'A · Estante 01',
  stage: 1,
  price: 18.5,
  supplier: 'Medisupply',
}

describe('ProductDetailContent', () => {
  afterEach(cleanup)

  it('requests deletion of the selected product', () => {
    const onDelete = vi.fn()
    render(<ProductDetailContent product={product} onDelete={onDelete} />)

    fireEvent.click(screen.getByRole('button', { name: 'Eliminar producto' }))

    expect(onDelete).toHaveBeenCalledWith(42)
  })

  it('does not show write actions when the user cannot write', () => {
    render(<ProductDetailContent product={product} />)

    expect(screen.queryByRole('button', { name: 'Eliminar producto' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Actualizar / registrar movimiento' })).toBeNull()
  })
})
