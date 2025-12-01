"use client"

import { useAuth } from "@/lib/hooks/use-auth"
import { CreateProjectForm } from "@/components/projects/create-project-form"
import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function CreateProjectPage() {
  const { user } = useAuth()

  if (user?.role !== "CREATOR") {
    return (
      <div className="container mx-auto px-4 py-16">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Only creators can create projects. Please register as a creator to access this feature.
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold">Create New Project</h1>
          <p className="mt-2 text-muted-foreground">Tell your story and connect with potential investors</p>
        </div>

        {/* Form Card */}
        <Card className="p-8">
          <CreateProjectForm />
        </Card>

        {/* Tips */}
        <Card className="border-primary/20 bg-primary/5 p-6">
          <h3 className="mb-3 font-semibold">Tips for Success</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Write a clear and compelling project title</li>
            <li>• Provide detailed information about your business</li>
            <li>• Set realistic funding goals and ROI expectations</li>
            <li>• Upload high-quality videos and images after creation</li>
            <li>• Respond promptly to investor inquiries</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
