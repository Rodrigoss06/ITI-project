import { ApiClient } from "./client"

export async function uploadProjectVideo(
  projectId: string,
  file: File,
): Promise<{ url: string }> {
  return ApiClient.uploadFile<{ url: string }>(
    `/uploads/projects/${projectId}/videos`,
    file,
  )
}

// (Opcional) si también tienes upload de imágenes y quieres dejarlo listo:
export async function uploadProjectImage(
  projectId: string,
  file: File,
): Promise<{ url: string }> {
  return ApiClient.uploadFile<{ url: string }>(
    `/uploads/projects/${projectId}/images`,
    file,
  )
}

