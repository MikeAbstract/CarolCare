import type { SensorReading } from '../types/sensor'

export const sensors: readonly SensorReading[] = [
  {
    name: 'Temperatura',
    value: '22,4',
    unit: '°C',
    description: 'Rango ideal: 18–25 °C',
    icon: 'thermometer',
    tone: 'bg-[#fff2dd] text-[#8e5705]',
    active: 4,
    total: 4,
  },
  {
    name: 'Humedad',
    value: '48',
    unit: '%',
    description: 'Rango ideal: 40–60 %',
    icon: 'drop',
    tone: 'bg-[#e8f3fc] text-[#285e85]',
    active: 4,
    total: 4,
  },
  {
    name: 'Lectores RFID',
    value: '3 / 4',
    unit: '',
    description: '1 lector sin conexión',
    icon: 'radio',
    tone: 'bg-[#e4f2eb] text-[#1b6b5c]',
    active: 3,
    total: 4,
  },
]

export const activeSensorsCount = sensors.reduce((sum, sensor) => sum + sensor.active, 0)
export const totalSensorsCount = sensors.reduce((sum, sensor) => sum + sensor.total, 0)
