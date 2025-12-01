// lib/api/pools.ts

import { projectsApi } from "./projects"
import type {
  Project,
  CreateProjectData,
  UpdateProjectData,
  Pool as FrontPool,
  CreatePoolData as FrontCreatePoolData,
} from "@/lib/types"

// Alias de tipos para no romper imports existentes
export type Pool = FrontPool
export type CreatePoolData = FrontCreatePoolData
export type UpdatePoolData = UpdateProjectData

// Si en otros sitios usas JoinPoolData:
export type JoinPoolData = {
  projectId: number
  amount: number
}

// --------- Helpers de mapeo entre Project (backend) y Pool (frontend) ---------

// Backend -> Frontend
function projectToPool(project: Project): Pool {
  const anyProject = project as any

  const pool: any = {
    // conservar todo lo del project original
    ...anyProject,

    // campos que el frontend de "pools" suele esperar
    name: anyProject.name ?? anyProject.title,
    description: anyProject.description,
    targetAmount: anyProject.targetAmount ?? anyProject.goalAmount,
    minContribution: anyProject.minContribution ?? 100,
    maxMembers: anyProject.maxMembers ?? 10,
  }

  return pool as Pool
}

// Frontend -> Backend (para crear/actualizar)
function poolToProjectPayload(pool: CreatePoolData): CreateProjectData {
  return {
    // mapeo directo
    title: pool.name,
    description: pool.description,
    goalAmount: pool.targetAmount,

    // valores por defecto mínimos para que pase la validación
    roi: 10, // ROI base (puedes ajustar más adelante)
    location: "Perú", // o "Lima, Perú" si prefieres
  }
}

// ------------------- CRUD "pools" = CRUD "projects" -------------------

// Lista de pools → en realidad lista de projects adaptados
export async function getPools(params?: {
  status?: string
  location?: string
  page?: number
  limit?: number
}): Promise<Pool[]> {
  const projects = await projectsApi.getProjects(params)
  return projects.map(projectToPool)
}

// Detalle de un pool → detalle de project adaptado
export async function getPoolById(id: number | string): Promise<Pool> {
  const project = await projectsApi.getProject(Number(id))
  return projectToPool(project)
}

// Crear pool → crear project a partir del formulario de pool
export async function createPool(data: CreatePoolData): Promise<Pool> {
  // Adaptar el payload al DTO del backend
  const payload = poolToProjectPayload(data)

  const project = await projectsApi.createProject(payload)

  // Devolverlo en formato Pool (con name, targetAmount, etc.)
  return projectToPool({
    ...(project as any),
    // sobreescribimos para conservar lo que el usuario eligió
    goalAmount: payload.goalAmount,
    title: payload.title,
  } as Project)
}

// Actualizar pool → actualizar project (ignorando campos extra de pool)
export async function updatePool(
  id: number | string,
  data: Partial<CreatePoolData>,
): Promise<Pool> {
  const partialPayload: Partial<CreateProjectData> = {}

  if (data.name) partialPayload.title = data.name
  if (data.description) partialPayload.description = data.description
  if (data.targetAmount) partialPayload.goalAmount = data.targetAmount

  // roi y location podrían ajustarse aquí en el futuro si los agregas al form

  const project = await projectsApi.updateProject(Number(id), partialPayload as UpdateProjectData)
  return projectToPool(project)
}

// Eliminar pool → eliminar project
export async function deletePool(
  id: number | string,
): Promise<{ id: number; deleted: boolean }> {
  return projectsApi.deleteProject(Number(id))
}

// "Unirse a un pool" – sigue sin backend real; mantenemos stub
export async function joinPool(_data: JoinPoolData): Promise<Pool> {
  throw new Error("joinPool no está implementado en el backend todavía.")
}

// Objeto agrupador
export const poolsApi = {
  getPools,
  getPoolById,
  createPool,
  updatePool,
  deletePool,
  joinPool,
}
