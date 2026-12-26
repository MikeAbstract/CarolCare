import type { IconName } from '../../../shared/components/Icon'

export interface SensorReading {
  name: string
  value: string
  unit: string
  description: string
  icon: IconName
  tone: string
  active: number
  total: number
}
