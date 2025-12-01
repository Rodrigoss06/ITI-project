"use client"

import useSWR from "swr"
import { investmentsApi } from "@/lib/api/investments"

export function useInvestments() {
  const { data, error, isLoading, mutate } = useSWR("/investments", () => investmentsApi.getMyInvestments(), {
    revalidateOnFocus: false,
    refreshInterval: 30000,
  })

  return {
    investments: data || [],
    isLoading,
    error,
    mutate,
  }
}

export function useInvestment(id: string) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? `/investments/${id}` : null,
    () => investmentsApi.getInvestmentById(id),
    {
      revalidateOnFocus: false,
    },
  )

  return {
    investment: data,
    isLoading,
    error,
    mutate,
  }
}

export function useInvestmentsByProject(projectId: string) {
  const { data, error, isLoading } = useSWR(
    projectId ? `/projects/${projectId}/investments` : null,
    () => investmentsApi.getInvestmentsByProject(projectId),
    {
      revalidateOnFocus: false,
    },
  )

  return {
    investments: data || [],
    isLoading,
    error,
  }
}
