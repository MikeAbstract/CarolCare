import { useCallback, useEffect, useMemo, useState } from 'react'
import { inventoryService } from '../services/inventoryService'
import type { Product, ProductFormValues } from '../types/inventory'
import { stockState } from '../utils/stockState'

interface UseInventoryOptions {
  enabled?: boolean
}

export function useInventory({ enabled = true }: UseInventoryOptions = {}) {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [stage, setStage] = useState<number | null>(null)
  const [status, setStatus] = useState('')
  const [abc, setAbc] = useState('')
  const [supplier, setSupplier] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const loadProducts = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const items = await inventoryService.list()
      setProducts(items)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo cargar el inventario.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      setProducts([])
      setError(null)
      return
    }
    void loadProducts()
  }, [enabled, loadProducts])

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

  const resetFilters = useCallback(() => {
    setQuery('')
    setStage(null)
    setStatus('')
    setAbc('')
    setSupplier('')
    setShowFilters(false)
  }, [])

  const saveProduct = useCallback(
    async (form: ProductFormValues, selected: Product | null): Promise<boolean> => {
      if (!form.name.trim() || !form.location.trim()) return false
      if (form.tag === 'RFID' && !form.code.trim()) return false

      const nextId = Math.max(...products.map(p => p.id), 0) + 1
      const payload: ProductFormValues = {
        ...form,
        name: form.name.trim(),
        location: form.location.trim(),
        supplier: form.supplier.trim(),
        code:
          form.tag === 'RFID'
            ? form.code.trim()
            : selected?.tag === 'QR'
              ? selected.code
              : `CC-${String(nextId + 1000).padStart(5, '0')}`,
      }

      setIsSaving(true)
      setError(null)
      try {
        const saved = selected
          ? await inventoryService.update(selected.id, payload)
          : await inventoryService.create(payload)

        setProducts(items =>
          selected ? items.map(p => (p.id === saved.id ? saved : p)) : [saved, ...items],
        )
        return true
      } catch (err) {
        setError(err instanceof Error ? err.message : 'No se pudo guardar el producto.')
        return false
      } finally {
        setIsSaving(false)
      }
    },
    [products],
  )

  const deleteProduct = useCallback(async (id: number): Promise<boolean> => {
    setIsDeleting(true)
    setError(null)
    try {
      await inventoryService.delete(id)
      setProducts(items => items.filter(product => product.id !== id))
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo eliminar el producto.')
      return false
    } finally {
      setIsDeleting(false)
    }
  }, [])

  return {
    products,
    visibleProducts,
    isLoading,
    isSaving,
    isDeleting,
    error,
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
    deleteProduct,
    refreshProducts: loadProducts,
  }
}
