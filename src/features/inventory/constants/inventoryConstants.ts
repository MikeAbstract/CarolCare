import type { AbcClass, Product, ProductFormValues, StockState } from '../types/inventory'

export const seedProducts: Product[] = [
  { id: 1, name: 'Guantes de nitrilo', type: 'Suministros', abc: 'A', tag: 'QR', code: 'CC-00124', qty: 1250, optimal: 1500, model: 'EOQ', location: 'A · Estante 01', stage: 1, price: 18.5, supplier: 'Medisupply' },
  { id: 2, name: 'Alcohol isopropílico', type: 'Materia prima', abc: 'A', tag: 'RFID', code: 'CC-00218', qty: 85, optimal: 400, model: 'EOQ', location: 'B · Estante 02', stage: 1, price: 32, supplier: 'Química Norte' },
  { id: 3, name: 'Kit de curación', type: 'Terminado', abc: 'B', tag: 'QR', code: 'CC-00306', qty: 640, optimal: 600, model: 'EOQ', location: 'A · Estante 03', stage: 2, price: 42, supplier: 'Medisupply' },
  { id: 4, name: 'Envases estériles', type: 'En proceso', abc: 'B', tag: 'RFID', code: 'CC-00452', qty: 1820, optimal: 1200, model: 'JIT', location: 'C · Estante 01', stage: 0, price: 11, supplier: 'Envases Atlas' },
  { id: 5, name: 'Etiquetas térmicas', type: 'Suministros', abc: 'C', tag: 'QR', code: 'CC-00517', qty: 2400, optimal: 2500, model: 'JIT', location: 'C · Estante 02', stage: 1, price: 3.2, supplier: 'Envases Atlas' },
  { id: 6, name: 'Mascarillas quirúrgicas', type: 'Terminado', abc: 'A', tag: 'RFID', code: 'CC-00631', qty: 3150, optimal: 3500, model: 'EOQ', location: 'A · Estante 04', stage: 3, price: 9, supplier: 'Medisupply' },
  { id: 7, name: 'Solución salina', type: 'Materia prima', abc: 'B', tag: 'QR', code: 'CC-00712', qty: 140, optimal: 500, model: 'EOQ', location: 'B · Estante 04', stage: 0, price: 26, supplier: 'Química Norte' },
  { id: 8, name: 'Rollos de gasa', type: 'En proceso', abc: 'C', tag: 'QR', code: 'CC-00809', qty: 3000, optimal: 3200, model: 'JIT', location: 'A · Estante 05', stage: 2, price: 12, supplier: 'Medisupply' },
  { id: 9, name: 'Batas quirurgicas', type: 'Suministros', abc: 'B', tag: 'QR', code: 'CC-00914', qty: 980, optimal: 750, model: 'JIT', location: 'B - Estante 05', stage: 1, price: 38, supplier: 'Medisupply' },
  { id: 10, name: 'Jeringas descartables', type: 'Terminado', abc: 'C', tag: 'RFID', code: 'CC-01026', qty: 300, optimal: 800, model: 'EOQ', location: 'C - Estante 03', stage: 3, price: 6.5, supplier: 'Clinica Caribe' },
]

export const abcStyles: Record<AbcClass, string> = {
  A: 'bg-[#dcefe8] text-[#165e4e]',
  B: 'bg-[#fff0d3] text-[#805000]',
  C: 'bg-[#e9eef9] text-[#385684]',
}

export const stateStyles: Record<StockState, string> = {
  Óptimo: 'bg-[#e5f3eb] text-[#176049]',
  'Stock bajo': 'bg-[#fff1d8] text-[#815000]',
  Exceso: 'bg-[#eaf0fc] text-[#3d5689]',
}

export const initialProductForm: ProductFormValues = {
  name: '',
  type: 'Materia prima',
  abc: 'A',
  tag: 'QR',
  code: '',
  qty: 0,
  optimal: 100,
  model: 'EOQ',
  location: '',
  stage: 0,
  price: 0,
  supplier: '',
}
