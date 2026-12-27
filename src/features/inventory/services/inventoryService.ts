import {
  extractApiError,
  httpClient,
  unwrapApiResponse,
} from '../../../core/api/httpClient'
import type { ApiResponse } from '../../../core/api/types'
import { env } from '../../../core/config/env'
import { inventoryMock } from '../mocks/inventoryMock'
import type { Product, ProductFormValues } from '../types/inventory'

export const inventoryService = {
  async list(): Promise<Product[]> {
    if (env.useMockApi) {
      return inventoryMock.list()
    }

    try {
      const { data } = await httpClient.get<ApiResponse<{ products: Product[] }>>('/inventory')
      return unwrapApiResponse(data).products
    } catch (error) {
      throw extractApiError(error)
    }
  },

  async create(payload: ProductFormValues): Promise<Product> {
    if (env.useMockApi) {
      return inventoryMock.create(payload)
    }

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
    if (env.useMockApi) {
      return inventoryMock.update(id, payload)
    }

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

  async delete(id: number): Promise<void> {
    if (env.useMockApi) {
      return inventoryMock.delete(id)
    }

    try {
      const { data } = await httpClient.delete<ApiResponse<{ message: string }>>(
        `/inventory/${id}`,
      )
      unwrapApiResponse(data)
    } catch (error) {
      throw extractApiError(error)
    }
  },
}
