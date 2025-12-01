"use client"

import useSWR from "swr"
import { projectsApi } from "@/lib/api/projects"
import type { ProjectFilters } from "@/lib/types"

export function useProjects(filters?: ProjectFilters) {
  const { data, error, isLoading, mutate } = useSWR(
    filters ? ["/projects", JSON.stringify(filters)] : "/projects",
    () => projectsApi.getProjects(filters),
    {
      revalidateOnFocus: false,
      refreshInterval: 30000,
    },
  )

  return {
    projects: data || [],
    isLoading,
    error,
    mutate,
  }
}

export function useProject(id: string) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? `/projects/${id}` : null,
    () => projectsApi.getProjectById(id),
    {
      revalidateOnFocus: false,
    },
  )

  return {
    project: data,
    isLoading,
    error,
    mutate,
  }
}

export function useProjectSearch(query: string) {
  const { data, error, isLoading } = useSWR(
    query ? ["/projects/search", query] : null,
    () => projectsApi.searchProjects(query),
    {
      revalidateOnFocus: false,
      dedupingInterval: 2000,
    },
  )

  return {
    projects: data || [],
    isLoading,
    error,
  }
}
