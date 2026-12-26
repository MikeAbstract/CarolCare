import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths = {
  logo: 'M12 2.8 21 8v8l-9 5.2L3 16V8l9-5.2ZM3.5 8.2l8.5 5 8.5-5M12 13.2v7.5M7.5 5.5l9 5.3v4',
  dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  box: 'm12 3 9 5v8l-9 5-9-5V8l9-5ZM3 8l9 5 9-5m-9 5v8M7.5 5.5l9 5',
  scan: 'M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3M8 8h2v2H8zm6 0h2v2h-2zm-6 6h2v2H8zm6 0h2v2h-2z',
  radio: 'M5 5a10 10 0 0 0 0 14m14 0a10 10 0 0 0 0-14M8 8a6 6 0 0 0 0 8m8 0a6 6 0 0 0 0-8m-2 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m14-14a4 4 0 0 1 0 8m6 6v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  chart: 'M3 3v18h18M8 16v-3m5 3V8m5 8V5',
  search: 'M16 11a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-1.4 3.6L20 20',
  plus: 'M12 5v14M5 12h14', bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  calendar: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16',
  chevron: 'm9 18 6-6-6-6', down: 'm6 9 6 6 6-6', arrow: 'M4 12h15m-6-6 6 6-6 6',
  wallet: 'M20 8V5H5a2 2 0 0 0 0 4h15v11H5a2 2 0 0 1-2-2V7m17 6h-5v3h5',
  alert: 'm12 3 10 17H2L12 3Zm0 6v4m0 3h.01',
  up: 'm3 17 6-6 4 4 7-8m-5 0h5v5',
  inbox: 'M4 4h16l2 10v6H2v-6l2-10Zm-2 10h6l2 3h4l2-3h6',
  warehouse: 'M3 21V8l9-5 9 5v13H3Zm4 0V11h10v10M7 15h10m-10 3h10',
  truck: 'M2 5h13v12H2zm13 4h4l3 4v4h-7M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  bag: 'M5 7h14l2 14H3L5 7Zm4 3V6a3 3 0 0 1 6 0v4',
  thermometer: 'M14 14.5V5a2 2 0 0 0-4 0v9.5a4 4 0 1 0 4 0ZM12 10v7',
  drop: 'M12 3c3 4 7 8 7 12a7 7 0 1 1-14 0c0-4 4-8 7-12Z',
  filter: 'M4 7h16M7 12h10m-7 5h4M8 5v4m8 1v4',
  eye: 'M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  menu: 'M3 6h18M3 12h18M3 18h18', x: 'm6 6 12 12M18 6 6 18', check: 'm5 12 4 4L19 6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4', activity: 'M2 12h5l3-7 4 14 3-7h5',
}
type IconName = keyof typeof paths
function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}><path d={paths[name]} /></svg>
}

const stages = [
  { name: 'Recepción', icon: 'inbox' }, { name: 'Almacenamiento', icon: 'warehouse' }, { name: 'Distribución', icon: 'truck' }, { name: 'Venta', icon: 'bag' },
] as const
const nav = [
  ['Dashboard', 'dashboard'], ['Inventario & Stock', 'box'], ['Trazabilidad', 'scan'], ['Monitoreo IoT', 'radio'],
  ['Modelos de inventario', 'layers'], ['Proveedores', 'users'], ['Reportes', 'chart'],
] as const
const types = ['Materia prima', 'En proceso', 'Terminado', 'Suministros'] as const
type Product = { id: number; name: string; type: typeof types[number]; abc: 'A' | 'B' | 'C'; tag: 'QR' | 'RFID'; code: string; qty: number; optimal: number; model: 'EOQ' | 'JIT'; location: string; stage: number; price: number; supplier: string }
const seed: Product[] = [
  { id: 1, name: 'Guantes de nitrilo', type: 'Suministros', abc: 'A', tag: 'QR', code: 'CC-00124', qty: 1250, optimal: 1500, model: 'EOQ', location: 'A · Estante 01', stage: 1, price: 18.5, supplier: 'Medisupply' },
  { id: 2, name: 'Alcohol isopropílico', type: 'Materia prima', abc: 'A', tag: 'RFID', code: 'CC-00218', qty: 85, optimal: 400, model: 'EOQ', location: 'B · Estante 02', stage: 1, price: 32, supplier: 'Química Norte' },
  { id: 3, name: 'Kit de curación', type: 'Terminado', abc: 'B', tag: 'QR', code: 'CC-00306', qty: 640, optimal: 600, model: 'EOQ', location: 'A · Estante 03', stage: 2, price: 42, supplier: 'Medisupply' },
  { id: 4, name: 'Envases estériles', type: 'En proceso', abc: 'B', tag: 'RFID', code: 'CC-00452', qty: 1820, optimal: 1200, model: 'JIT', location: 'C · Estante 01', stage: 0, price: 11, supplier: 'Envases Atlas' },
  { id: 5, name: 'Etiquetas térmicas', type: 'Suministros', abc: 'C', tag: 'QR', code: 'CC-00517', qty: 2400, optimal: 2500, model: 'JIT', location: 'C · Estante 02', stage: 1, price: 3.2, supplier: 'Envases Atlas' },
  { id: 6, name: 'Mascarillas quirúrgicas', type: 'Terminado', abc: 'A', tag: 'RFID', code: 'CC-00631', qty: 3150, optimal: 3500, model: 'EOQ', location: 'A · Estante 04', stage: 3, price: 9, supplier: 'Medisupply' },
  { id: 7, name: 'Solución salina', type: 'Materia prima', abc: 'B', tag: 'QR', code: 'CC-00712', qty: 140, optimal: 500, model: 'EOQ', location: 'B · Estante 04', stage: 0, price: 26, supplier: 'Química Norte' },
  { id: 8, name: 'Rollos de gasa', type: 'En proceso', abc: 'C', tag: 'QR', code: 'CC-00809', qty: 3000, optimal: 3200, model: 'JIT', location: 'A · Estante 05', stage: 2, price: 12, supplier: 'Medisupply' },
]
const sensors = [
  { name: 'Temperatura', value: '22,4', unit: '°C', description: 'Rango ideal: 18–25 °C', icon: 'thermometer', tone: 'bg-[#fff2dd] text-[#8e5705]', active: 4, total: 4 },
  { name: 'Humedad', value: '48', unit: '%', description: 'Rango ideal: 40–60 %', icon: 'drop', tone: 'bg-[#e8f3fc] text-[#285e85]', active: 4, total: 4 },
  { name: 'Lectores RFID', value: '3 / 4', unit: '', description: '1 lector sin conexión', icon: 'radio', tone: 'bg-[#e4f2eb] text-[#1b6b5c]', active: 3, total: 4 },
] as const
const abcStyles = { A: 'bg-[#dcefe8] text-[#165e4e]', B: 'bg-[#fff0d3] text-[#805000]', C: 'bg-[#e9eef9] text-[#385684]' }
const stateStyles = { 'Óptimo': 'bg-[#e5f3eb] text-[#176049]', 'Stock bajo': 'bg-[#fff1d8] text-[#815000]', 'Exceso': 'bg-[#eaf0fc] text-[#3d5689]' }
const stockState = (p: Product) => p.qty < p.optimal * .6 ? 'Stock bajo' : p.qty > p.optimal * 1.25 ? 'Exceso' : 'Óptimo'
const units = (n: number) => new Intl.NumberFormat('es-MX').format(n)
const money = (n: number) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(n)
const panel = 'rounded-[16px] border border-line bg-white shadow-[0_2px_3px_#0b3b3605]'
const muted = 'text-muted'
const control = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-[9px] border border-line bg-white px-3 font-semibold text-ink hover:bg-mist'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-[9px] bg-[#f5a623] px-4 font-bold text-[#332200] hover:bg-[#ffb53e]'
const field = 'min-h-11 w-full rounded-[9px] border border-line bg-white px-3 text-ink'
const initialForm = { name: '', type: 'Materia prima', abc: 'A', tag: 'QR', code: '', qty: 0, optimal: 100, model: 'EOQ', location: '', stage: 0, price: 0, supplier: '' } satisfies Omit<Product, 'id'>

function Pill({ children, className }: { children: ReactNode; className: string }) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${className}`}>{children}</span>
}
function Metric({ title, value, icon, tone, children }: { title: string; value: string; icon: IconName; tone: string; children: ReactNode }) {
  return <article className={`${panel} min-w-0 px-4 py-4 xl:px-5`}>
    <div className="flex min-h-10 items-center gap-3"><span className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${tone}`}><Icon name={icon} /></span><h2 className="font-semibold leading-tight text-muted">{title}</h2></div>
    <p className="mt-3 text-[29px] leading-none font-bold tracking-[-.05em] tabular-nums text-ink">{value}</p>
    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-sm text-muted">{children}</div>
  </article>
}

function App() {
  const [products, setProducts] = useState(seed)
  const [view, setView] = useState<number>(0)
  const [query, setQuery] = useState('')
  const [stage, setStage] = useState<number | null>(null)
  const [status, setStatus] = useState('')
  const [abc, setAbc] = useState('')
  const [supplier, setSupplier] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [modal, setModal] = useState<'add' | 'edit' | 'detail' | 'alerts' | 'profile' | null>(null)
  const [selected, setSelected] = useState<Product | null>(null)
  const [form, setForm] = useState<Omit<Product, 'id'>>(initialForm)
  const [notice, setNotice] = useState('')
  const [alertsRead, setAlertsRead] = useState(false)
  const [now, setNow] = useState(() => new Date())
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { const timer = window.setInterval(() => setNow(new Date()), 60_000); return () => window.clearInterval(timer) }, [])
  useEffect(() => {
    if (modal && !dialog.current?.open) dialog.current?.showModal()
    else if (!modal && dialog.current?.open) dialog.current.close()
  }, [modal])
  useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(''), 3500); return () => window.clearTimeout(timer) }, [notice])

  const total = products.reduce((sum, p) => sum + p.qty, 0)
  const value = products.reduce((sum, p) => sum + p.qty * p.price, 0)
  const low = products.filter(p => stockState(p) === 'Stock bajo')
  const active = sensors.reduce((sum, sensor) => sum + sensor.active, 0)
  const sensorCount = sensors.reduce((sum, sensor) => sum + sensor.total, 0)
  const suppliers = [...new Set(products.map(p => p.supplier).filter(Boolean))]
  const visible = products.filter(p => (stage === null || p.stage === stage) && (!status || stockState(p) === status) && (!abc || p.abc === abc) && (!supplier || p.supplier === supplier) && `${p.name} ${p.code} SKU-${String(p.id).padStart(3, '0')} ${p.tag}`.toLowerCase().includes(query.trim().toLowerCase()))
  const date = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(now)
  const go = (next: number) => { setView(next); setQuery(''); setStage(null); setStatus(''); setAbc(''); setSupplier(''); setShowFilters(false); setShowMenu(false) }
  const openForm = (p?: Product) => { setSelected(p ?? null); setForm(p ?? initialForm); setModal(p ? 'edit' : 'add') }
  const set = <K extends keyof typeof initialForm>(key: K, value: (typeof form)[K]) => setForm(f => ({ ...f, [key]: value }))
  const save = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.location.trim()) return
    const id = selected?.id ?? Math.max(...products.map(p => p.id), 0) + 1
    const product = { ...form, id, name: form.name.trim(), code: form.tag === 'RFID' ? form.code.trim() : (selected?.tag === 'QR' ? selected.code : `CC-${String(id + 1000).padStart(5, '0')}`) }
    if (!product.code) return
    setProducts(items => selected ? items.map(p => p.id === id ? product : p) : [product, ...items])
    setAlertsRead(false); setModal(null); setNotice(selected ? 'Registro actualizado' : 'Producto registrado')
  }
  const exportCsv = () => {
    const cell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`
    const csv = ['Producto,Código,Categoría,ABC,Stock,Punto óptimo,Estado', ...products.map(p => [p.name, p.code, p.type, p.abc, p.qty, p.optimal, stockState(p)].map(cell).join(','))].join('\r\n')
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a'); link.href = url; link.download = 'carolcare-inventario.csv'; link.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setNotice('Reporte CSV descargado')
  }
  const summary = [
    'Supervisa tu inventario, trazabilidad y condiciones de almacén en un solo lugar.',
    'Consulta existencias, etiquetas y niveles de reposición.', 'Sigue los productos a través de cada etapa del almacén.',
    'Consulta las lecturas de ejemplo y la disponibilidad de los dispositivos.', 'Revisa los criterios de reposición y la clasificación de tu inventario.',
    'Consulta los proveedores asociados a tus productos.', 'Consulta un resumen del inventario y descárgalo en CSV.',
  ]
  const track = <section className={`${panel} p-5`} aria-labelledby="trace-title">
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div><h2 id="trace-title" className="text-[18px] font-bold tracking-tight text-ink">Trazabilidad en tiempo real</h2><p className={`mt-0.5 ${muted}`}>Flujo de productos a través de la cadena de suministro</p></div>
      <Pill className="bg-[#e6f2eb] text-[#176049]"><span className="size-1.5 rounded-full bg-[#258366]" /> Simulación</Pill>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-0">
      {stages.map((s, i) => <div key={s.name} className="relative min-w-0">
        {i < 3 && <span className="pointer-events-none absolute top-[26px] left-[calc(50%+32px)] z-0 hidden w-[calc(100%-64px)] border-t border-dashed border-[#b5ccc4] md:block" />}
        <button type="button" aria-pressed={stage === i} onClick={() => setStage(stage === i ? null : i)} className="relative z-10 flex min-h-24 w-full flex-col items-center rounded-xl p-1 text-center hover:bg-mist aria-pressed:bg-[#edf6f1]">
          <span className={`grid size-11 place-items-center rounded-xl ${stage === i || (stage === null && i === 1) ? 'bg-[#dcefe6] text-[#155d4f]' : 'bg-[#f0f6f3] text-[#306b5f]'}`}><Icon name={s.icon} /></span>
          <span className="mt-1.5 font-bold text-ink">{s.name}</span><span className={muted}>{units(products.filter(p => p.stage === i).reduce((n, p) => n + p.qty, 0))} unidades</span>
        </button>
      </div>)}
    </div>
  </section>

  const inventory = <section className={`${panel} min-w-0`} aria-labelledby="inventory-title">
    <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-4 pb-3">
      <div><h2 id="inventory-title" className="text-[18px] font-bold tracking-tight text-ink">Control de inventario</h2><p className={`mt-0.5 ${muted}`}>Existencias y niveles de reposición</p></div>
      <button className={control} aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}><Icon name="filter" size={17} /> Filtros{(status || abc) && <span className="size-2 rounded-full bg-emerald" />}</button>
    </div>
    {showFilters && <div className="grid grid-cols-1 gap-2 border-t border-line px-5 py-3 sm:grid-cols-2">
      <label className="grid gap-1 font-semibold">Estado<select className={field} value={status} onChange={e => setStatus(e.target.value)}><option value="">Todos los estados</option>{Object.keys(stateStyles).map(s => <option key={s}>{s}</option>)}</select></label>
      <label className="grid gap-1 font-semibold">Clasificación<select className={field} value={abc} onChange={e => setAbc(e.target.value)}><option value="">Todas las clases</option>{Object.keys(abcStyles).map(s => <option key={s}>{s}</option>)}</select></label>
    </div>}
    {(stage !== null || supplier || query) && <div className="flex flex-wrap items-center gap-2 border-t border-line px-5 py-1">
      {stage !== null && <button className="flex min-h-11 items-center gap-2 font-semibold text-emerald" onClick={() => setStage(null)}>{stages[stage].name} <Icon name="x" size={15} /></button>}
      {supplier && <button className="flex min-h-11 items-center gap-2 font-semibold text-emerald" onClick={() => setSupplier('')}>{supplier} <Icon name="x" size={15} /></button>}
      {query && <button className="flex min-h-11 items-center gap-2 font-semibold text-emerald" onClick={() => setQuery('')}>Búsqueda: {query} <Icon name="x" size={15} /></button>}
    </div>}
    <div className="hidden xl:block">
      <table className="w-full table-fixed text-left">
        <thead className="border-y border-line bg-[#f5f8f7] text-muted"><tr>{[['Producto', 'w-[28%] pl-5'], ['ABC', 'w-[9%]'], ['QR / RFID', 'w-[18%]'], ['Stock / EOQ', 'w-[19%]'], ['Estado', 'w-[18%]'], ['Acción', 'w-[8%]']].map(([label, width]) => <th scope="col" key={label} className={`${width} py-3 font-semibold`}><span className={label === 'Acción' ? 'sr-only' : ''}>{label}</span></th>)}</tr></thead>
        <tbody>{visible.map(p => <tr key={p.id} className="border-b border-line last:border-b-0 hover:bg-[#fafcfb]">
          <td className="py-3 pr-2 pl-5"><div className="font-bold text-ink">{p.name}</div><div className={muted}>{p.type}</div></td>
          <td><Pill className={abcStyles[p.abc]}>{p.abc}</Pill></td>
          <td><div className="flex items-center gap-1.5 font-semibold text-ink"><Icon name={p.tag === 'QR' ? 'scan' : 'radio'} size={15} className="text-emerald" />{p.tag}</div><div className={`${muted} break-all pr-1`}>{p.code}</div></td>
          <td className="pr-2 tabular-nums"><strong>{units(p.qty)}</strong><span className={muted}> / {units(p.optimal)}</span></td>
          <td><Pill className={stateStyles[stockState(p)]}><span className="size-1.5 rounded-full bg-current" />{stockState(p)}</Pill></td>
          <td><button className="grid size-11 place-items-center rounded-lg text-emerald hover:bg-mist" aria-label={`Ver detalle de ${p.name}`} title="Ver detalle" onClick={() => { setSelected(p); setModal('detail') }}><Icon name="eye" size={18} /></button></td>
        </tr>)}</tbody>
      </table>
    </div>
    <div className="grid gap-0 border-t border-line xl:hidden">
      {visible.map(p => <article key={p.id} className="grid gap-2 border-b border-line px-5 py-3 last:border-b-0">
        <div className="flex flex-wrap justify-between gap-2"><div><h3 className="font-bold">{p.name}</h3><p className={muted}>{p.type}</p></div><div className="flex flex-wrap items-start gap-1"><Pill className={abcStyles[p.abc]}>{p.abc}</Pill><Pill className={stateStyles[stockState(p)]}>{stockState(p)}</Pill></div></div>
        <div className="flex flex-wrap items-center justify-between gap-x-3"><span className={`${muted} break-all`}>{p.tag} · {p.code}</span><span><b>{units(p.qty)}</b> / {units(p.optimal)} EOQ</span><button className="min-h-11 rounded-lg font-semibold text-emerald" onClick={() => { setSelected(p); setModal('detail') }}>Ver detalle</button></div>
      </article>)}
    </div>
    {!visible.length && <p className="px-5 py-8 text-center text-muted">No hay productos que coincidan con los filtros.</p>}
    <footer className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-t border-line px-5 text-muted"><span>{visible.length} de {products.length} productos</span>{view === 0 && <button className="flex min-h-11 items-center gap-2 font-bold text-emerald" onClick={() => go(1)}>Ver inventario <Icon name="arrow" size={17} /></button>}</footer>
  </section>

  const monitoring = <section className={`${panel} p-4 xl:p-5`}>
    <div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className="text-[18px] font-bold tracking-tight text-ink">Monitoreo IoT & RFID</h2><p className={`mt-0.5 ${muted}`}>Condiciones del almacén</p></div><Pill className="bg-[#e6f2eb] text-[#176049]"><span className="size-1.5 rounded-full bg-current" /> Demo</Pill></div>
    <div className="mt-4 grid gap-2.5">
      {sensors.map(s => <div key={s.name} className="flex flex-wrap items-center gap-3 rounded-[11px] border border-line bg-[#fafcfb] p-2.5">
        <span className={`grid size-9 shrink-0 place-items-center rounded-[9px] ${s.tone}`}><Icon name={s.icon} size={18} /></span>
        <div className="min-w-0 flex-1"><h3 className="font-bold text-ink">{s.name}</h3><p className={muted}>{s.description}</p></div><p className="ml-auto text-lg font-bold tracking-tight tabular-nums text-ink">{s.value}<span className="ml-0.5 text-sm font-semibold">{s.unit}</span></p>
      </div>)}
    </div>
    {view === 0 && <button className="mt-2 flex min-h-11 items-center gap-2 font-bold text-emerald" onClick={() => go(3)}>Ver sensores <Icon name="arrow" size={17} /></button>}
  </section>

  const groups = (['A', 'B', 'C'] as const).map((key, i) => ({ key, name: ['Clase A', 'Clase B', 'Clase C'][i], color: ['#1b6b5c', '#e9a028', '#9fb8b0'][i], count: products.filter(p => p.abc === key).length }))
  const abcChart = <section className={`${panel} p-4 xl:p-5`}>
    <h2 className="text-[18px] font-bold tracking-tight text-ink">Distribución ABC</h2><p className={`mt-0.5 ${muted}`}>Productos por clasificación</p>
    <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
      <div className="relative grid size-27 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(${groups[0].color} 0 ${100 * groups[0].count / products.length}%, ${groups[1].color} 0 ${100 * (groups[0].count + groups[1].count) / products.length}%, ${groups[2].color} 0)` }}>
        <div className="grid size-19 content-center rounded-full bg-white text-center"><b className="text-xl leading-tight">{products.length}</b><span className="text-xs text-muted">productos</span></div>
      </div>
      <div className="min-w-28 flex-1">{groups.map(g => <button key={g.key} aria-pressed={abc === g.key} className="flex min-h-11 w-full items-center gap-2 rounded-lg px-1 text-left hover:bg-mist aria-pressed:bg-[#edf6f1]" onClick={() => { if (view !== 0) go(1); setAbc(abc === g.key ? '' : g.key); setShowFilters(true) }}><span className="size-2.5 rounded-full" style={{ background: g.color }} /><span className={muted}>{g.name}</span><strong className="ml-auto">{g.count}</strong></button>)}</div>
    </div>
  </section>

  return <div className="min-h-screen bg-mist text-sm text-ink">
    {showMenu && <button aria-label="Cerrar navegación" onClick={() => setShowMenu(false)} className="fixed inset-0 z-30 bg-[#102d28]/50 lg:hidden" />}
    <aside aria-label="Barra lateral" inert={!showMenu ? undefined : false} className={`fixed inset-y-0 left-0 z-40 flex w-[232px] flex-col bg-[#0b3b36] px-4 text-white transition-transform ${showMenu ? 'translate-x-0' : 'invisible -translate-x-full lg:visible lg:translate-x-0'}`}>
      <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-white/15 px-2">
        <div className="grid size-10 place-items-center rounded-xl bg-[#f5a623] text-[#173a31]"><Icon name="logo" size={24} /></div>
        <div><div className="text-[23px] leading-none font-extrabold tracking-[-.045em]">CarolCare<span className="text-[#f5a623]">.</span></div><div className="mt-1 text-xs font-medium text-[#c2d9d3]">Inventario inteligente</div></div>
      </div>
      <nav aria-label="Navegación principal" className="flex-1 overflow-y-auto py-6">
        <p className="mb-3 px-3 text-xs font-bold tracking-[.14em] text-[#b4d0c8]">ESPACIO DE TRABAJO</p>
        <div className="grid gap-1">{nav.map(([label, icon], i) => <button key={label} aria-current={view === i ? 'page' : undefined} onClick={() => go(i)} className={`relative flex min-h-11 w-full items-center gap-3 rounded-[9px] px-3 text-left font-semibold ${view === i ? 'bg-[#1b6b5c] text-white' : 'text-[#d4e6e0] hover:bg-white/10'}`}>
          <Icon name={icon} size={18} />{label}{view === i && <span className="absolute right-3 size-1.5 rounded-full bg-[#f5a623]" />}
        </button>)}</div>
      </nav>
      <div className="pb-4">
        <div className="mb-4 flex items-center gap-2 rounded-[9px] border border-white/15 bg-white/5 px-3 py-2.5 text-[#d4e6e0]"><span className="size-2 rounded-full bg-[#72cf9e]" /> Almacén central</div>
        <button onClick={() => setModal('profile')} className="flex min-h-14 w-full items-center gap-2.5 rounded-[9px] border-t border-white/15 pt-2 text-left hover:bg-white/10">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#d9ece4] font-bold text-[#19554a]">AM</span>
          <span className="min-w-0 flex-1"><strong className="block">Ana Morales</strong><span className="text-[#c2d9d3]">Administradora</span></span><Icon name="down" size={15} />
        </button>
      </div>
    </aside>
    <div className="min-w-0 lg:ml-[232px]">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex min-h-[72px] max-w-[1600px] flex-wrap items-center gap-2 px-4 py-2.5 sm:gap-3 sm:px-6 xl:px-8">
          <button className={`${control} lg:hidden`} aria-label="Abrir navegación" aria-expanded={showMenu} onClick={() => setShowMenu(true)}><Icon name="menu" /></button>
          <label className="relative order-last min-w-0 flex-[1_0_100%] sm:order-none sm:max-w-[390px] sm:flex-[1_1_220px]">
            <span className="sr-only">Buscar por SKU, nombre o código QR</span><Icon name="search" size={19} className="pointer-events-none absolute top-3 left-3 text-muted" />
            <input type="search" placeholder="Buscar por SKU, nombre o código QR..." value={query} onChange={e => { if (![0, 1, 2].includes(view)) go(1); setQuery(e.target.value) }} className={`${field} bg-[#f5f8f7] pl-10 placeholder:text-muted`} />
          </label>
          <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">
            <button onClick={() => openForm()} className={primary}><Icon name="plus" size={19} /><span className="sm:hidden">Registrar</span><span className="hidden sm:inline">Registrar producto / movimiento</span></button>
            <button className={`${control} relative w-11 px-0`} aria-label={alertsRead ? 'Notificaciones' : `Notificaciones: ${low.length + 1} alertas`} onClick={() => { setAlertsRead(true); setModal('alerts') }}><Icon name="bell" size={19} />{!alertsRead && <span className="absolute top-2 right-2 size-2 rounded-full border border-white bg-[#e09a1d]" />}</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-4 pt-6 pb-8 sm:px-6 xl:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div><p className="mb-1.5 flex items-center gap-2 text-xs font-extrabold tracking-[.16em] text-emerald"><span className="size-1.5 rounded-full bg-[#228471]" /> OPERACIONES / INVENTARIO</p><h1 className="text-[32px] leading-[1.12] font-extrabold tracking-[-.045em] text-ink sm:text-[38px]">{view === 0 ? 'Resumen de inventario' : nav[view][0]}</h1><p className="mt-2 text-muted">{summary[view]}</p></div>
          <div className="flex min-h-10 items-center gap-2 rounded-[9px] border border-line bg-white px-3 font-semibold text-muted"><Icon name="calendar" size={17} className="text-emerald" /><time dateTime={`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`}>{date}</time></div>
        </div>
        {view === 0 && <div className="grid gap-5">
          <section aria-label="Indicadores de inventario" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Metric title="Total en stock" value={units(total)} icon="box" tone="bg-[#e3f1eb] text-emerald"><span className="font-bold text-emerald">{products.length} productos</span><span>· unidades registradas</span></Metric>
            <Metric title="Valor del inventario" value={money(value)} icon="wallet" tone="bg-[#e3f1eb] text-emerald"><span>Valor de existencias · USD</span></Metric>
            <Metric title="Alertas de reposición" value={units(low.length)} icon="alert" tone="bg-[#fff0d6] text-[#8a5100]"><span className="font-bold text-[#845100]">Stock bajo</span><span>· por debajo del mínimo</span></Metric>
            <Metric title="Sensores IoT activos" value={`${active} / ${sensorCount}`} icon="radio" tone="bg-[#e7f0fb] text-[#38648b]"><span className="size-1.5 rounded-full bg-[#258366]" /><span>22,4 °C · 48 % HR</span></Metric>
          </section>
          {track}
          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.97fr)_minmax(0,1fr)]">{inventory}<div className="grid gap-5">{monitoring}{abcChart}</div></div>
        </div>}
        {view === 1 && inventory}
        {view === 2 && <div className="grid gap-5">{track}{inventory}</div>}
        {view === 3 && <div className="max-w-2xl">{monitoring}</div>}
        {view === 4 && <div className="grid items-start gap-5 md:grid-cols-3">{[['EOQ', 'Cantidad económica de pedido', 'Utiliza un punto óptimo de stock como referencia para planificar la reposición.'], ['JIT', 'Just-in-Time', 'Repón en función de la demanda y evita acumular existencias innecesarias.']].map(([key, title, desc]) => <article key={key} className={`${panel} p-5`}><Icon name="layers" className="mb-3 text-emerald" /><h2 className="text-lg font-bold">{title}</h2><p className="my-2 text-muted">{desc}</p><Pill className="bg-[#e5f3eb] text-emerald">{products.filter(p => p.model === key).length} productos · {key}</Pill></article>)}{abcChart}</div>}
        {view === 5 && <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{suppliers.map(s => <article key={s} className={`${panel} p-5`}><Icon name="users" className="mb-3 text-emerald" /><h2 className="text-lg font-bold">{s}</h2><p className="mt-1 text-muted">{products.filter(p => p.supplier === s).length} productos asociados</p><button className="mt-2 flex min-h-11 items-center gap-2 font-bold text-emerald" onClick={() => { go(1); setSupplier(s) }}>Ver productos <Icon name="arrow" size={17} /></button></article>)}</div>}
        {view === 6 && <div className="grid items-start gap-5 md:grid-cols-2"><section className={`${panel} p-5`}><h2 className="text-lg font-bold">Resumen del almacén</h2><p className="mt-2 text-muted">{units(total)} unidades · {products.length} productos · {low.length} alertas</p><p className="mt-2 font-semibold">{money(value)} USD en existencias</p><button className={`${primary} mt-4`} onClick={exportCsv}><Icon name="download" size={17} /> Descargar CSV</button></section>{abcChart}</div>}
        <footer className="mt-5 text-muted">CarolCare · Datos de demostración</footer>
      </main>
    </div>
    <dialog ref={dialog} onClose={() => setModal(null)} onClick={e => { if (e.target === e.currentTarget) setModal(null) }} className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[500px] bg-white p-0 text-ink shadow-2xl backdrop:bg-[#092e29]/50" aria-labelledby="dialog-title">
      {modal && <div className="flex min-h-full flex-col">
        <div className="flex items-start justify-between gap-3 border-b border-line p-5 sm:p-6"><div><p className="text-xs font-bold tracking-[.12em] text-emerald">CAROLCARE</p><h2 id="dialog-title" className="mt-1 text-2xl font-extrabold tracking-tight">{modal === 'add' ? 'Registrar producto' : modal === 'edit' ? 'Actualizar inventario' : modal === 'detail' ? 'Detalle del producto' : modal === 'alerts' ? 'Notificaciones' : 'Perfil de usuario'}</h2></div><button className={`${control} w-11 px-0`} aria-label="Cerrar panel" onClick={() => setModal(null)}><Icon name="x" /></button></div>
        {(modal === 'add' || modal === 'edit') && <form onSubmit={save} className="flex flex-1 flex-col">
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <p className="text-muted sm:col-span-2">Los cambios se guardan durante esta sesión de demostración.</p>
            <label className="grid gap-1.5 font-semibold sm:col-span-2">Nombre del producto<input className={field} required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Ej. Guantes de nitrilo" /></label>
            <label className="grid gap-1.5 font-semibold">Tipo de inventario<select className={field} value={form.type} onChange={e => set('type', e.target.value as Product['type'])}>{types.map(t => <option key={t}>{t}</option>)}</select></label>
            <label className="grid gap-1.5 font-semibold">Clasificación ABC<select className={field} value={form.abc} onChange={e => set('abc', e.target.value as Product['abc'])}>{Object.keys(abcStyles).map(a => <option key={a}>{a}</option>)}</select></label>
            {([['Cantidad', 'qty', 0], ['Punto óptimo', 'optimal', 1], ['Valor unitario (USD)', 'price', 0]] as const).map(([label, key, min]) => <label key={key} className="grid gap-1.5 font-semibold">{label}<input className={field} type="number" min={min} step={key === 'price' ? '.01' : '1'} required value={form[key]} onChange={e => set(key, e.target.valueAsNumber)} /></label>)}
            <label className="grid gap-1.5 font-semibold">Modelo de reposición<select className={field} value={form.model} onChange={e => set('model', e.target.value as Product['model'])}><option>EOQ</option><option value="JIT">Just-in-Time</option></select></label>
            <label className="grid gap-1.5 font-semibold">Ubicación en almacén<input className={field} required value={form.location} onChange={e => set('location', e.target.value)} placeholder="Ej. A · Estante 01" /></label>
            <label className="grid gap-1.5 font-semibold">Etapa del flujo<select className={field} value={form.stage} onChange={e => set('stage', Number(e.target.value))}>{stages.map((s, i) => <option key={s.name} value={i}>{s.name}</option>)}</select></label>
            <label className="grid gap-1.5 font-semibold sm:col-span-2">Proveedor (opcional)<input className={field} value={form.supplier} onChange={e => set('supplier', e.target.value)} /></label>
            <fieldset className="grid gap-2 sm:col-span-2"><legend className="mb-2 font-semibold">Etiqueta de trazabilidad</legend><div className="grid gap-2 sm:grid-cols-2">{(['QR', 'RFID'] as const).map(tag => <label key={tag} className={`${control} justify-start has-checked:border-emerald has-checked:bg-mist`}><input type="radio" name="tag" className="accent-emerald" checked={form.tag === tag} onChange={() => { set('tag', tag); set('code', selected?.tag === tag ? selected.code : '') }} />{tag === 'QR' ? 'Asignar código QR' : 'Vincular tag RFID'}</label>)}</div>
              {form.tag === 'RFID' ? <label className="grid gap-1.5 font-semibold">Identificador RFID<input className={field} required value={form.code} onChange={e => set('code', e.target.value)} /></label> : <p className={muted}>Se asignará un identificador QR de ejemplo al guardar.</p>}
            </fieldset>
          </div>
          <div className="mt-auto flex flex-wrap justify-end gap-2 border-t border-line p-5 sm:p-6"><button type="button" className={control} onClick={() => setModal(null)}>Cancelar</button><button type="submit" className={primary}><Icon name="check" size={17} /> Guardar registro</button></div>
        </form>}
        {modal === 'detail' && selected && <div className="p-5 sm:p-6"><div className="mb-5 flex flex-wrap items-center gap-2"><h3 className="text-xl font-bold">{selected.name}</h3><Pill className={stateStyles[stockState(selected)]}>{stockState(selected)}</Pill></div><dl className="grid grid-cols-2 gap-4">{[['Tipo', selected.type], ['Clasificación ABC', selected.abc], ['Etiqueta', `${selected.tag} · ${selected.code}`], ['SKU', `SKU-${String(selected.id).padStart(3, '0')}`], ['Stock / objetivo', `${units(selected.qty)} / ${units(selected.optimal)}`], ['Modelo', selected.model], ['Ubicación', selected.location], ['Etapa', stages[selected.stage].name]].map(([label, val]) => <div key={label}><dt className={muted}>{label}</dt><dd className="mt-1 font-bold break-words">{val}</dd></div>)}</dl><button className={`${primary} mt-6`} onClick={() => openForm(selected)}>Actualizar / registrar movimiento</button></div>}
        {modal === 'alerts' && <div className="grid gap-3 p-5 sm:p-6">{low.map(p => <button key={p.id} onClick={() => { setSelected(p); setModal('detail') }} className={`${control} justify-start py-2 text-left`}><Icon name="alert" className="text-[#845100]" /><span><strong className="block">{p.name} · Stock bajo</strong><span className={muted}>{units(p.qty)} unidades disponibles · objetivo {units(p.optimal)}</span></span></button>)}<button className={`${control} justify-start py-2 text-left`} onClick={() => { go(3); setModal(null) }}><Icon name="radio" className="text-emerald" /><span><strong className="block">Lector RFID sin conexión</strong><span className={muted}>1 de 4 lectores no está disponible.</span></span></button></div>}
        {modal === 'profile' && <div className="p-5 sm:p-6"><p className="text-xl font-bold">Ana Morales</p><p className="mt-1 text-muted">Administradora · Almacén central</p><p className="mt-4 text-muted">Perfil de ejemplo para esta demostración.</p></div>}
      </div>}
    </dialog>
    <div role="status" className={notice ? 'fixed right-4 bottom-4 z-50 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-xl bg-[#0b3b36] px-4 py-3 font-semibold text-white shadow-lg' : 'sr-only'}>{notice && <><Icon name="check" size={18} />{notice}</>}</div>
  </div>
}

export default App
