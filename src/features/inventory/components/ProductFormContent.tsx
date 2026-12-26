import { type FormEvent } from 'react'
import { uiTokens } from '../../../core/theme/uiTokens'
import { Icon } from '../../../shared/components/Icon'
import { stages } from '../../traceability'
import { abcStyles } from '../constants/inventoryConstants'
import {
  productTypes,
  type Product,
  type ProductFormValues,
} from '../types/inventory'

interface ProductFormContentProps {
  form: ProductFormValues
  selected: Product | null
  isSaving?: boolean
  onChange: <K extends keyof ProductFormValues>(key: K, value: ProductFormValues[K]) => void
  onCancel: () => void
  onSubmit: (e: FormEvent) => void
}

export function ProductFormContent({
  form,
  selected,
  isSaving = false,
  onChange,
  onCancel,
  onSubmit,
}: ProductFormContentProps) {
  return (
    <form onSubmit={onSubmit} className="flex flex-1 flex-col">
      <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
        <p className="text-muted sm:col-span-2">
          Los cambios se guardan durante esta sesión de demostración.
        </p>

        <label className="grid gap-1.5 font-semibold sm:col-span-2">
          Nombre del producto
          <input
            className={uiTokens.field}
            required
            value={form.name}
            onChange={e => onChange('name', e.target.value)}
            placeholder="Ej. Guantes de nitrilo"
          />
        </label>

        <label className="grid gap-1.5 font-semibold">
          Tipo de inventario
          <select
            className={uiTokens.field}
            value={form.type}
            onChange={e => onChange('type', e.target.value as Product['type'])}
          >
            {productTypes.map(t => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-1.5 font-semibold">
          Clasificación ABC
          <select
            className={uiTokens.field}
            value={form.abc}
            onChange={e => onChange('abc', e.target.value as Product['abc'])}
          >
            {Object.keys(abcStyles).map(a => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>

        {(
          [
            ['Cantidad', 'qty', 0],
            ['Punto óptimo', 'optimal', 1],
            ['Valor unitario (USD)', 'price', 0],
          ] as const
        ).map(([label, key, min]) => (
          <label key={key} className="grid gap-1.5 font-semibold">
            {label}
            <input
              className={uiTokens.field}
              type="number"
              min={min}
              step={key === 'price' ? '.01' : '1'}
              required
              value={form[key]}
              onChange={e => onChange(key, e.target.valueAsNumber)}
            />
          </label>
        ))}

        <label className="grid gap-1.5 font-semibold">
          Modelo de reposición
          <select
            className={uiTokens.field}
            value={form.model}
            onChange={e => onChange('model', e.target.value as Product['model'])}
          >
            <option>EOQ</option>
            <option value="JIT">Just-in-Time</option>
          </select>
        </label>

        <label className="grid gap-1.5 font-semibold">
          Ubicación en almacén
          <input
            className={uiTokens.field}
            required
            value={form.location}
            onChange={e => onChange('location', e.target.value)}
            placeholder="Ej. A · Estante 01"
          />
        </label>

        <label className="grid gap-1.5 font-semibold">
          Etapa del flujo
          <select
            className={uiTokens.field}
            value={form.stage}
            onChange={e => onChange('stage', Number(e.target.value))}
          >
            {stages.map((s, i) => (
              <option key={s.name} value={i}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1.5 font-semibold sm:col-span-2">
          Proveedor (opcional)
          <input
            className={uiTokens.field}
            value={form.supplier}
            onChange={e => onChange('supplier', e.target.value)}
          />
        </label>

        <fieldset className="grid gap-2 sm:col-span-2">
          <legend className="mb-2 font-semibold">Etiqueta de trazabilidad</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {(['QR', 'RFID'] as const).map(tag => (
              <label
                key={tag}
                className={`${uiTokens.control} justify-start has-checked:border-emerald has-checked:bg-mist`}
              >
                <input
                  type="radio"
                  name="tag"
                  className="accent-emerald"
                  checked={form.tag === tag}
                  onChange={() => {
                    onChange('tag', tag)
                    onChange('code', selected?.tag === tag ? selected.code : '')
                  }}
                />
                {tag === 'QR' ? 'Asignar código QR' : 'Vincular tag RFID'}
              </label>
            ))}
          </div>
          {form.tag === 'RFID' ? (
            <label className="grid gap-1.5 font-semibold">
              Identificador RFID
              <input
                className={uiTokens.field}
                required
                value={form.code}
                onChange={e => onChange('code', e.target.value)}
              />
            </label>
          ) : (
            <p className={uiTokens.muted}>Se asignará un identificador QR de ejemplo al guardar.</p>
          )}
        </fieldset>
      </div>

      <div className="mt-auto flex flex-wrap justify-end gap-2 border-t border-line p-5 sm:p-6">
        <button type="button" className={uiTokens.control} onClick={onCancel} disabled={isSaving}>
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSaving}
          className={`${uiTokens.primary} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          <Icon name="check" size={17} /> {isSaving ? 'Guardando...' : 'Guardar registro'}
        </button>
      </div>
    </form>
  )
}
