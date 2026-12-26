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
  plus: 'M12 5v14M5 12h14',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  calendar: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16',
  chevron: 'm9 18 6-6-6-6',
  down: 'm6 9 6 6 6-6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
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
  eyeOff: 'M17.9 17.9A10.1 10.1 0 0 1 12 18c-6.4 0-10-6-10-6a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9.1 9.1 0 0 1 12 4c6.4 0 10 6 10 6a18.5 18.5 0 0 1-2.2 3.2m-5.7-.9a3 3 0 1 1-4.2-4.2M2 2l20 20',
  menu: 'M3 6h18M3 12h18M3 18h18',
  x: 'm6 6 12 12M18 6 6 18',
  check: 'm5 12 4 4L19 6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  activity: 'M2 12h5l3-7 4 14 3-7h5',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9',
}

export type IconName = keyof typeof paths

export function Icon({
  name,
  size = 20,
  className = '',
}: {
  name: IconName
  size?: number
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  )
}
