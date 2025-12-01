"use client"

import useSWR from "swr"
import { usersApi } from "@/lib/api/users"

export function useUser(id?: string) {
  const { data, error, isLoading, mutate } = useSWR(id ? `/users/${id}` : null, () => usersApi.getUserById(id!), {
    revalidateOnFocus: false,
  })

  return {
    user: data,
    isLoading,
    error,
    mutate,
  }
}

export function useUsers(filters?: { role?: string; isKYCVerified?: boolean }) {
  const { data, error, isLoading, mutate } = useSWR(["/users", filters], () => usersApi.getUsers(filters), {
    revalidateOnFocus: false,
  })

  return {
    users: data || [],
    isLoading,
    error,
    mutate,
  }
}
