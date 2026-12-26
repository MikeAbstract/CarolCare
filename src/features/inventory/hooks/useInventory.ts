import { useMemo, useState } from 'react'
import { seedProducts } from '../constants/inventoryConstants'
import type { Product, ProductFormValues } from '../types/inventory'
import { stockState } from '../utils/stockState'

export function useInventory() {
  const [products, setProducts] = useState<Product[]>(seedProducts)
  const [query, setQuery] = useState('')
  const [stage, setStage] = useState<number | null>(null)
  const [status, setStatus] = useState('')
  const [abc, setAbc] = useState('')
  const [supplier, setSupplier] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const totalUnits = useMemo(() => products.reduce((sum, p) => sum + p.qty, 0), [products])
  const totalValue = useMemo(
    () => products.reduce((sum, p) => sum + p.qty * p.price, 0),
    [products],
  )
  const lowStockProducts = useMemo(
    () => products.filter(p => stockState(p) === 'Stock bajo'),
    [products],
  )
  const suppliers = useMemo(
    () => [...new Set(products.map(p => p.supplier).filter(Boolean))],
    [products],
  )

  const visibleProducts = useMemo(
    () =>
      products.filter(
        p =>
          (stage === null || p.stage === stage) &&
          (!status || stockState(p) === status) &&
          (!abc || p.abc === abc) &&
          (!supplier || p.supplier === supplier) &&
          `${p.name} ${p.code} SKU-${String(p.id).padStart(3, '0')} ${p.tag}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      ),
    [products, stage, status, abc, supplier, query],
  )

  const resetFilters = () => {
    setQuery('')
    setStage(null)
    setStatus('')
    setAbc('')
    setSupplier('')
    setShowFilters(false)
  }

  const saveProduct = (form: ProductFormValues, selected: Product | null): boolean => {
    if (!form.name.trim() || !form.location.trim()) return false
    const id = selected?.id ?? Math.max(...products.map(p => p.id), 0) + 1
    const product: Product = {
      ...form,
      id,
      name: form.name.trim(),
      code:
        form.tag === 'RFID'
          ? form.code.trim()
          : selected?.tag === 'QR'
            ? selected.code
            : `CC-${String(id + 1000).padStart(5, '0')}`,
    }
    if (!product.code) return false

    setProducts(items =>
      selected ? items.map(p => (p.id === id ? product : p)) : [product, ...items],
    )
    return true
  }

  return {
    products,
    visibleProducts,
    totalUnits,
    totalValue,
    lowStockProducts,
    suppliers,
    query,
    setQuery,
    stage,
    setStage,
    status,
    setStatus,
    abc,
    setAbc,
    supplier,
    setSupplier,
    showFilters,
    setShowFilters,
    resetFilters,
    saveProduct,
  }
}
