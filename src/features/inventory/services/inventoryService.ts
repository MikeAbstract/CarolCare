import {
  extractApiError,
  httpClient,
  unwrapApiResponse,
} from '../../../core/api/httpClient'
import type { ApiResponse } from '../../../core/api/types'
import type { Product, ProductFormValues } from '../types/inventory'

export const inventoryService = {
  async list(): Promise<Product[]> {
    try {
      const { data } = await httpClient.get<ApiResponse<{ products: Product[] }>>('/inventory')
      return unwrapApiResponse(data).products
    } catch (error) {
      throw extractApiError(error)
    }
  },

  async create(payload: ProductFormValues): Promise<Product> {
    try {
      const { data } = await httpClient.post<ApiResponse<{ product: Product }>>(
        '/inventory',
        payload,
      )
      return unwrapApiResponse(data).product
    } catch (error) {
      throw extractApiError(error)
    }
  },

  async update(id: number, payload: ProductFormValues): Promise<Product> {
    try {
      const { data } = await httpClient.patch<ApiResponse<{ product: Product }>>(
        `/inventory/${id}`,
        payload,
      )
      return unwrapApiResponse(data).product
    } catch (error) {
      throw extractApiError(error)
    }
  },
}
