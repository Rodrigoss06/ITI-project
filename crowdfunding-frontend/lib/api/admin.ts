// lib/api/admin.ts
import { ApiClient } from "./client"
import type { User, Project, Investment } from "@/lib/types"

export type AdminStats = {
  totalUsers: number
  totalProjects: number
  totalInvestments: number
  totalRevenue: number
  activeProjects: number
  pendingKYC: number
}

export async function getAdminStats(): Promise<AdminStats> {
  return ApiClient.request<AdminStats>("/admin/stats")
}

export async function getAllUsers(params?: {
  role?: string
  limit?: number
  page?: number
}): Promise<{ data: User[]; total: number }> {
  // si quieres soportar filtros, puedes construir query string como en projects.ts
  return ApiClient.request<{ data: User[]; total: number }>("/admin/users")
}

export async function updateUserRole(
  userId: number,
  role: "USER" | "CREATOR" | "ADMIN",
): Promise<User> {
  return ApiClient.request<User>(`/admin/users/${userId}/role`, {
    method: "PATCH",
    body: JSON.stringify({ role }),
  })
}

export async function getAllProjects(params?: {
  status?: string
  limit?: number
  page?: number
}): Promise<{ data: Project[]; total: number }> {
  return ApiClient.request<{ data: Project[]; total: number }>("/admin/projects")
}

export async function updateProjectStatus(
  projectId: number,
  status: string,
): Promise<Project> {
  return ApiClient.request<Project>(`/admin/projects/${projectId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  })
}

export async function getAllInvestments(params?: {
  limit?: number
  page?: number
}): Promise<{ data: Investment[]; total: number }> {
  return ApiClient.request<{ data: Investment[]; total: number }>(
    "/admin/investments",
  )
}

/**
 * 👇 Este objeto satisface el import:
 * import { adminApi } from "@/lib/api/admin"
 */
export const adminApi = {
  getAdminStats,
  getAllUsers,
  updateUserRole,
  getAllProjects,
  updateProjectStatus,
  getAllInvestments,
}

