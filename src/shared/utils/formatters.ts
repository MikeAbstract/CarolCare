export const units = (n: number): string => new Intl.NumberFormat('es-MX').format(n)

export const money = (n: number): string =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(n)
