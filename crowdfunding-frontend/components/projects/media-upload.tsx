"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { uploadProjectVideo, uploadProjectImage } from "@/lib/api/uploads"
import { Video, ImageIcon, X } from "lucide-react"

interface MediaUploadProps {
  projectId: string
  type: "video" | "image"
  onUploadComplete: (url: string) => void
}

export function MediaUpload({ projectId, type, onUploadComplete }: MediaUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const validTypes =
      type === "video" ? ["video/mp4", "video/quicktime", "video/webm"] : ["image/jpeg", "image/png", "image/webp"]

    if (!validTypes.includes(file.type)) {
      setError(`Invalid file type. Please upload a ${type} file.`)
      return
    }

    // Validate file size (50MB for video, 5MB for image)
    const maxSize = type === "video" ? 50 * 1024 * 1024 : 5 * 1024 * 1024
    if (file.size > maxSize) {
      setError(`File too large. Maximum size is ${type === "video" ? "50MB" : "5MB"}.`)
      return
    }

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result as string)
    }
    reader.readAsDataURL(file)

    // Upload file
    handleUpload(file)
  }

  const handleUpload = async (file: File) => {
    setIsUploading(true)
    setError(null)
    setProgress(0)

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90))
      }, 300)

      const uploadFn = type === "video" ? uploadProjectVideo : uploadProjectImage
      const result = await uploadFn(projectId, file)

      clearInterval(progressInterval)
      setProgress(100)

      setTimeout(() => {
        onUploadComplete(result.url)
        setPreview(null)
        setProgress(0)
      }, 500)
    } catch (err: any) {
      setError(err.message || "Upload failed")
    } finally {
      setIsUploading(false)
    }
  }

  const handleRemovePreview = () => {
    setPreview(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <Card className="p-6">
      <input
        ref={fileInputRef}
        type="file"
        accept={type === "video" ? "video/*" : "image/*"}
        onChange={handleFileSelect}
        className="hidden"
      />

      {!preview ? (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="flex w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 p-12 transition-colors hover:border-primary hover:bg-muted/50"
        >
          {type === "video" ? (
            <Video className="mb-4 h-12 w-12 text-muted-foreground" />
          ) : (
            <ImageIcon className="mb-4 h-12 w-12 text-muted-foreground" />
          )}
          <p className="mb-2 text-sm font-medium">Click to upload {type === "video" ? "video" : "image"}</p>
          <p className="text-xs text-muted-foreground">
            {type === "video" ? "MP4, MOV or WebM (max 50MB)" : "JPG, PNG or WebP (max 5MB)"}
          </p>
        </button>
      ) : (
        <div className="space-y-4">
          {/* Preview */}
          <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
            {type === "video" ? (
              <video src={preview} className="h-full w-full object-cover" controls />
            ) : (
              <img src={preview || "/placeholder.svg"} alt="Preview" className="h-full w-full object-cover" />
            )}
            {!isUploading && (
              <Button
                size="icon"
                variant="destructive"
                className="absolute right-2 top-2"
                onClick={handleRemovePreview}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Uploading...</span>
                <span className="font-medium">{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mt-4 rounded-lg border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}
    </Card>
  )
}
