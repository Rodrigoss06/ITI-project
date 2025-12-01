import { ApiClient } from "./client"
import type { User } from "../types"

export const usersApi = {
  async getUsers(): Promise<User[]> {
    return ApiClient.request<User[]>("/users")
  },

  async getUser(id: number): Promise<User> {
    return ApiClient.request<User>(`/users/${id}`)
  },

  async updateUser(id: number, data: Partial<User>): Promise<User> {
    return ApiClient.request<User>(`/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  },

  async deleteUser(id: number): Promise<{ id: number; deleted: boolean }> {
    return ApiClient.request(`/users/${id}`, { method: "DELETE" })
  },

  async uploadProfileImage(file: File): Promise<{ user: User; url: string }> {
    return ApiClient.uploadFile<{ user: User; url: string }>("/uploads/profile", file)
  },
}

// 👇 Añade estos exports al final
export const getUsers = usersApi.getUsers
export const getUser = usersApi.getUser
export const updateUser = usersApi.updateUser
export const deleteUser = usersApi.deleteUser
export const uploadProfileImage = usersApi.uploadProfileImage

// Este es el que te falta para el componente:
export const updateProfile = usersApi.updateUser
