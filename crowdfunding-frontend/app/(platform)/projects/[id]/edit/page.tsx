"use client"

import { use, useState } from "react"
import useSWR, { mutate } from "swr"
import { getProjectById, updateProject } from "@/lib/api/projects"
import { MediaUpload } from "@/components/projects/media-upload"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Loader2, Video, ImageIcon, Trash2 } from "lucide-react"
import Link from "next/link"
import { formatCurrency, formatPercentage } from "@/lib/utils/format"

interface EditProjectPageProps {
  params: Promise<{ id: string }>
}

export default function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = use(params)
  const [activeTab, setActiveTab] = useState("video")

  const { data: project, error, isLoading } = useSWR(`/projects/${id}`, () => getProjectById(id))

  const handleVideoUpload = async (url: string) => {
    try {
      await updateProject(id, { videoUrl: url })
      mutate(`/projects/${id}`)
    } catch (err) {
      console.error("Failed to update video:", err)
    }
  }

  const handleImageUpload = async (url: string) => {
    try {
      const updatedImages = [...(project?.images || []), url]
      await updateProject(id, { images: updatedImages })
      mutate(`/projects/${id}`)
    } catch (err) {
      console.error("Failed to update images:", err)
    }
  }

  const handleRemoveImage = async (imageUrl: string) => {
    try {
      const updatedImages = project?.images?.filter((img) => img !== imageUrl) || []
      await updateProject(id, { images: updatedImages })
      mutate(`/projects/${id}`)
    } catch (err) {
      console.error("Failed to remove image:", err)
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Project not found</h2>
          <Button asChild className="mt-6">
            <Link href="/create">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button asChild variant="ghost" className="mb-6">
        <Link href={`/projects/${id}`}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          View Project
        </Link>
      </Button>

      <div className="space-y-8">
        {/* Header */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Badge variant="secondary">{project.category}</Badge>
            <Badge variant={project.status === "ACTIVE" ? "default" : "secondary"}>{project.status}</Badge>
          </div>
          <h1 className="text-3xl font-bold">{project.title}</h1>
          <p className="mt-2 text-muted-foreground">{project.description}</p>
        </div>

        {/* Project Stats */}
        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm text-muted-foreground">Raised</p>
              <p className="text-2xl font-bold">{formatCurrency(project.raisedAmount)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Goal</p>
              <p className="text-2xl font-bold">{formatCurrency(project.goalAmount)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ROI</p>
              <p className="text-2xl font-bold text-success">{formatPercentage(project.roi)}</p>
            </div>
          </div>
        </Card>

        <Separator />

        {/* Media Upload Tabs */}
        <div>
          <h2 className="mb-4 text-2xl font-bold">Project Media</h2>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="video" className="gap-2">
                <Video className="h-4 w-4" />
                Video
              </TabsTrigger>
              <TabsTrigger value="images" className="gap-2">
                <ImageIcon className="h-4 w-4" />
                Images
              </TabsTrigger>
            </TabsList>

            <TabsContent value="video" className="space-y-4">
              {project.videoUrl ? (
                <Card className="overflow-hidden">
                  <video src={project.videoUrl} controls className="aspect-video w-full" />
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground">
                      Video uploaded successfully. You can upload a new video to replace it.
                    </p>
                  </div>
                </Card>
              ) : (
                <p className="mb-4 text-sm text-muted-foreground">
                  Upload a promotional video to showcase your business
                </p>
              )}
              <MediaUpload projectId={id} type="video" onUploadComplete={handleVideoUpload} />
            </TabsContent>

            <TabsContent value="images" className="space-y-4">
              {project.images && project.images.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {project.images.map((image, index) => (
                    <Card key={index} className="overflow-hidden">
                      <div className="relative aspect-video">
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`Project image ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <Button
                          size="icon"
                          variant="destructive"
                          className="absolute right-2 top-2"
                          onClick={() => handleRemoveImage(image)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
              <p className="text-sm text-muted-foreground">
                Upload images to give investors a visual understanding of your business
              </p>
              <MediaUpload projectId={id} type="image" onUploadComplete={handleImageUpload} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
