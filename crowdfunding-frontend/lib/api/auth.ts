import { ApiClient } from "./client"
import type { AuthResponse, LoginData, RegisterData, User } from "../types"

export const authApi = {
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await ApiClient.request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    })
    ApiClient.setTokens(response.accessToken, response.refreshToken)
    return response
  },

  async login(data: LoginData): Promise<AuthResponse> {
    const response = await ApiClient.request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    })
    ApiClient.setTokens(response.accessToken, response.refreshToken)
    return response
  },

  async logout(): Promise<void> {
    try {
      await ApiClient.request("/auth/logout", { method: "POST" })
    } finally {
      ApiClient.clearTokens()
    }
  },

  async getMe(): Promise<User> {
    return ApiClient.request<User>("/auth/me")
  },

  async refreshToken(refreshToken: string): Promise<AuthResponse> {
    return ApiClient.request<AuthResponse>("/auth/refresh", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    })
  },
}
