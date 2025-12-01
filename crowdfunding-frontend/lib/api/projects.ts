import { ApiClient } from "./client"
import type { Project, CreateProjectData, UpdateProjectData, ProjectMedia } from "../types"

export const projectsApi = {
  async getProjects(params?: {
    status?: string
    location?: string
    page?: number
    limit?: number
  }): Promise<Project[]> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString())
        }
      })
    }
    const query = queryParams.toString()
    return ApiClient.request<Project[]>(`/projects${query ? `?${query}` : ""}`)
  },

  async getProject(id: number): Promise<Project> {
    return ApiClient.request<Project>(`/projects/${id}`)
  },

  async searchProjects(query: string): Promise<Project[]> {
    return ApiClient.request<Project[]>(`/projects/search?query=${encodeURIComponent(query)}`)
  },

  async createProject(data: CreateProjectData): Promise<Project> {
    return ApiClient.request<Project>("/projects", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async updateProject(id: number, data: UpdateProjectData): Promise<Project> {
    return ApiClient.request<Project>(`/projects/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  },

  async deleteProject(id: number): Promise<{ id: number; deleted: boolean }> {
    return ApiClient.request(`/projects/${id}`, { method: "DELETE" })
  },

  async getProjectMedia(projectId: number): Promise<ProjectMedia[]> {
    return ApiClient.request<ProjectMedia[]>(`/uploads/projects/${projectId}/media`)
  },

  async uploadImage(projectId: number, file: File): Promise<{ media: ProjectMedia; url: string }> {
    return ApiClient.uploadFile<{ media: ProjectMedia; url: string }>(`/uploads/projects/${projectId}/images`, file)
  },

  async uploadVideo(projectId: number, file: File): Promise<{ media: ProjectMedia; url: string }> {
    return ApiClient.uploadFile<{ media: ProjectMedia; url: string }>(`/uploads/projects/${projectId}/videos`, file)
  },
}

export const getProjects = projectsApi.getProjects
export const getProjectById = projectsApi.getProject  
export const searchProjects = projectsApi.searchProjects
export const createProject = projectsApi.createProject
export const updateProject = projectsApi.updateProject
export const deleteProject = projectsApi.deleteProject
export const getProjectMedia = projectsApi.getProjectMedia
export const uploadImage = projectsApi.uploadImage
export const uploadVideo = projectsApi.uploadVideo
