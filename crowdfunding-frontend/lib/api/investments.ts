// lib/api/investments.ts

import { ApiClient } from "./client"
import type { Investment, CreateInvestmentData, Payment } from "../types"

export const investmentsApi = {
  async getInvestments(params?: {
    userId?: number
    projectId?: number
  }): Promise<Investment[]> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString())
        }
      })
    }
    const query = queryParams.toString()
    return ApiClient.request<Investment[]>(`/investments${query ? `?${query}` : ""}`)
  },

  async getInvestment(id: number): Promise<Investment> {
    return ApiClient.request<Investment>(`/investments/${id}`)
  },

  async createInvestment(data: CreateInvestmentData): Promise<{
    investment: Investment
    payment: Payment
  }> {
    return ApiClient.request("/investments", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },
}

// 🔹 Helper para obtener el userId (mínimamente funcional)
function getCurrentUserId(): number | null {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem("userId")
  if (!raw) return null
  const n = Number(raw)
  return Number.isNaN(n) ? null : n
}

// 🔹 Función que usa el frontend (InvestmentForm)
// Firma: createInvestment(projectId, { amount })
export async function createInvestment(
  projectId: number,
  data: { amount: number },
): Promise<{ investment: Investment; payment: Payment }> {
  // Intenta obtener el userId del cliente
  let userId = getCurrentUserId()

  // 🧩 Modo mínimo funcional: si no hay userId en localStorage,
  // puedes usar un valor fijo (ej. 1) hasta que conectes auth real.
  if (!userId) {
    userId = 1
  }

  const payload: CreateInvestmentData = {
    userId,
    projectId,
    amount: data.amount,
  }

  return investmentsApi.createInvestment(payload)
}

// Alias/exports adicionales
export const getInvestments = investmentsApi.getInvestments
export const getInvestmentById = investmentsApi.getInvestment

// “Mis inversiones” → el backend debería obtener el userId del token
export async function getMyInvestments(): Promise<Investment[]> {
  return investmentsApi.getInvestments()
}
