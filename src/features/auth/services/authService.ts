import {
  extractApiError,
  httpClient,
  unwrapApiResponse,
} from '../../../core/api/httpClient'
import type { ApiResponse } from '../../../core/api/types'
import { env } from '../../../core/config/env'
import { authMock } from '../mocks/authMock'
import type {
  AuthSession,
  AuthUser,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
} from '../types/auth'

export const authService = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    if (env.useMockApi) {
      return authMock.login(payload)
    }

    try {
      const { data } = await httpClient.post<ApiResponse<LoginResponse>>('/auth/login', payload)
      return unwrapApiResponse(data)
    } catch (error) {
      throw extractApiError(error)
    }
  },

  async register(payload: RegisterPayload): Promise<AuthUser> {
    if (env.useMockApi) {
      return authMock.register(payload)
    }

    try {
      const { data } = await httpClient.post<ApiResponse<{ user: AuthUser }>>(
        '/auth/register',
        payload,
      )
      return unwrapApiResponse(data).user
    } catch (error) {
      throw extractApiError(error)
    }
  },

  async logout(): Promise<void> {
    if (env.useMockApi) {
      return authMock.logout()
    }

    try {
      await httpClient.post<ApiResponse<{ message: string }>>('/auth/logout')
    } catch (error) {
      throw extractApiError(error)
    }
  },

  async listSessions(): Promise<AuthSession[]> {
    if (env.useMockApi) {
      return authMock.listSessions()
    }

    try {
      const { data } = await httpClient.get<ApiResponse<{ sessions: AuthSession[] }>>(
        '/auth/sessions',
      )
      return unwrapApiResponse(data).sessions
    } catch (error) {
      throw extractApiError(error)
    }
  },
}
