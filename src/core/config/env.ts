export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api',
  useMockApi:
    import.meta.env.VITE_USE_MOCK_API !== undefined
      ? import.meta.env.VITE_USE_MOCK_API !== 'false'
      : import.meta.env.VITE_USE_MOCK_AUTH !== 'false',
} as const
