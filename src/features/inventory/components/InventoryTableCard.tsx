import { uiTokens } from '../../../core/theme/uiTokens'
import { Icon } from '../../../shared/components/Icon'
import { Pill } from '../../../shared/components/Pill'
import { units } from '../../../shared/utils/formatters'
import { stages } from '../../traceability'
import { abcStyles, stateStyles } from '../constants/inventoryConstants'
import type { Product } from '../types/inventory'
import { stockState } from '../utils/stockState'

interface InventoryTableCardProps {
  products: Product[]
  totalCount: number
  suppliers: string[]
  query: string
  stage: number | null
  status: string
  abc: string
  supplier: string
  showFilters: boolean
  showFooterLink: boolean
  onToggleFilters: () => void
  onStatusChange: (value: string) => void
  onAbcChange: (value: string) => void
  onSupplierChange: (value: string) => void
  onClearStage: () => void
  onClearSupplier: () => void
  onClearQuery: () => void
  onSelectProduct: (product: Product) => void
  onViewAll: () => void
}

export function InventoryTableCard({
  products,
  totalCount,
  suppliers,
  query,
  stage,
  status,
  abc,
  supplier,
  showFilters,
  showFooterLink,
  onToggleFilters,
  onStatusChange,
  onAbcChange,
  onSupplierChange,
  onClearStage,
  onClearSupplier,
  onClearQuery,
  onSelectProduct,
  onViewAll,
}: InventoryTableCardProps) {
  return (
    <section className={`${uiTokens.panel} min-w-0`} aria-labelledby="inventory-title">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-4 pb-3">
        <div>
          <h2 id="inventory-title" className="text-[18px] font-bold tracking-tight text-ink">
            Control de inventario
          </h2>
          <p className={`mt-0.5 ${uiTokens.muted}`}>Existencias y niveles de reposición</p>
        </div>
        <button className={uiTokens.control} aria-expanded={showFilters} onClick={onToggleFilters}>
          <Icon name="filter" size={17} /> Filtros
          {(status || abc || supplier) && <span className="size-2 rounded-full bg-emerald" />}
        </button>
      </div>

      {showFilters && (
        <div className="grid grid-cols-1 gap-2 border-t border-line px-5 py-3 sm:grid-cols-3">
          <label className="grid gap-1 font-semibold">
            Estado
            <select
              className={uiTokens.field}
              value={status}
              onChange={e => onStatusChange(e.target.value)}
            >
              <option value="">Todos los estados</option>
              {Object.keys(stateStyles).map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 font-semibold">
            Clasificación
            <select
              className={uiTokens.field}
              value={abc}
              onChange={e => onAbcChange(e.target.value)}
            >
              <option value="">Todas las clases</option>
              {Object.keys(abcStyles).map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 font-semibold">
            Proveedor
            <select
              className={uiTokens.field}
              value={supplier}
              onChange={e => onSupplierChange(e.target.value)}
            >
              <option value="">Todos los proveedores</option>
              {suppliers.map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
      )}

      {(stage !== null || supplier || query) && (
        <div className="flex flex-wrap items-center gap-2 border-t border-line px-5 py-1">
          {stage !== null && (
            <button
              className="flex min-h-11 items-center gap-2 font-semibold text-emerald"
              onClick={onClearStage}
            >
              {stages[stage].name} <Icon name="x" size={15} />
            </button>
          )}
          {supplier && (
            <button
              className="flex min-h-11 items-center gap-2 font-semibold text-emerald"
              onClick={onClearSupplier}
            >
              {supplier} <Icon name="x" size={15} />
            </button>
          )}
          {query && (
            <button
              className="flex min-h-11 items-center gap-2 font-semibold text-emerald"
              onClick={onClearQuery}
            >
              Búsqueda: {query} <Icon name="x" size={15} />
            </button>
          )}
        </div>
      )}

      <div className="hidden xl:block">
        <table className="w-full table-fixed text-left">
          <thead className="border-y border-line bg-[#f5f8f7] text-muted">
            <tr>
              {[
                ['Producto', 'w-[22%] pl-5'],
                ['ABC', 'w-[8%]'],
                ['QR / RFID', 'w-[15%]'],
                ['Stock / EOQ', 'w-[17%]'],
                ['Estado', 'w-[15%]'],
                ['Proveedor', 'w-[16%]'],
                ['Acción', 'w-[7%]'],
              ].map(([label, width]) => (
                <th scope="col" key={label} className={`${width} py-3 font-semibold`}>
                  <span className={label === 'Acción' ? 'sr-only' : ''}>{label}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-line last:border-b-0 hover:bg-[#fafcfb]">
                <td className="py-3 pr-2 pl-5">
                  <div className="font-bold text-ink">{p.name}</div>
                  <div className={uiTokens.muted}>{p.type}</div>
                </td>
                <td>
                  <Pill className={abcStyles[p.abc]}>{p.abc}</Pill>
                </td>
                <td>
                  <div className="flex items-center gap-1.5 font-semibold text-ink">
                    <Icon
                      name={p.tag === 'QR' ? 'scan' : 'radio'}
                      size={15}
                      className="text-emerald"
                    />
                    {p.tag}
                  </div>
                  <div className={`${uiTokens.muted} break-all pr-1`}>{p.code}</div>
                </td>
                <td className="pr-2 tabular-nums">
                  <strong>{units(p.qty)}</strong>
                  <span className={uiTokens.muted}> / {units(p.optimal)}</span>
                </td>
                <td>
                  <Pill className={stateStyles[stockState(p)]}>
                    <span className="size-1.5 rounded-full bg-current" />
                    {stockState(p)}
                  </Pill>
                </td>
                <td className="pr-2">
                  <span className="block truncate text-ink">{p.supplier || '—'}</span>
                </td>
                <td>
                  <button
                    className="grid size-11 place-items-center rounded-lg text-emerald hover:bg-mist"
                    aria-label={`Ver detalle de ${p.name}`}
                    title="Ver detalle"
                    onClick={() => onSelectProduct(p)}
                  >
                    <Icon name="eye" size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-0 border-t border-line xl:hidden">
        {products.map(p => (
          <article key={p.id} className="grid gap-2 border-b border-line px-5 py-3 last:border-b-0">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <h3 className="font-bold">{p.name}</h3>
                <p className={uiTokens.muted}>
                  {p.type}
                  {p.supplier ? ` · ${p.supplier}` : ''}
                </p>
              </div>
              <div className="flex flex-wrap items-start gap-1">
                <Pill className={abcStyles[p.abc]}>{p.abc}</Pill>
                <Pill className={stateStyles[stockState(p)]}>{stockState(p)}</Pill>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-3">
              <span className={`${uiTokens.muted} break-all`}>
                {p.tag} · {p.code}
              </span>
              <span>
                <b>{units(p.qty)}</b> / {units(p.optimal)} EOQ
              </span>
              <button
                className="min-h-11 rounded-lg font-semibold text-emerald"
                onClick={() => onSelectProduct(p)}
              >
                Ver detalle
              </button>
            </div>
          </article>
        ))}
      </div>

      {!products.length && (
        <p className="px-5 py-8 text-center text-muted">
          No hay productos que coincidan con los filtros.
        </p>
      )}

      <footer className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-t border-line px-5 text-muted">
        <span>
          {products.length} de {totalCount} productos
        </span>
        {showFooterLink && (
          <button
            className="flex min-h-11 items-center gap-2 font-bold text-emerald"
            onClick={onViewAll}
          >
            Ver inventario <Icon name="arrow" size={17} />
          </button>
        )}
      </footer>
    </section>
  )
}
