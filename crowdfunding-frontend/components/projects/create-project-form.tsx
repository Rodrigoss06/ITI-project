"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createProjectSchema, type CreateProjectInput } from "@/lib/utils/validators"
import { createProject } from "@/lib/api/projects"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function CreateProjectForm() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateProjectInput>({
    resolver: zodResolver(createProjectSchema),
  })

  const category = watch("category")

  const onSubmit = async (data: CreateProjectInput) => {
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await createProject(data)
      router.push(`/projects/${response.id}/edit`)
    } catch (err: any) {
      setError(err.message || "Failed to create project")
      setIsSubmitting(false)
    }
  }

  const steps = [
    { number: 1, title: "Basic Info", fields: ["title", "description", "category"] },
    { number: 2, title: "Funding", fields: ["goalAmount", "duration", "roi"] },
    { number: 3, title: "Location", fields: ["location"] },
  ]

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.number} className="flex flex-1 items-center">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                  currentStep >= step.number
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background"
                }`}
              >
                {step.number}
              </div>
              <span
                className={`hidden text-sm font-medium sm:inline ${
                  currentStep >= step.number ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`mx-2 h-0.5 flex-1 ${currentStep > step.number ? "bg-primary" : "bg-border"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Basic Info */}
      {currentStep === 1 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Project Title *</Label>
            <Input id="title" {...register("title")} placeholder="Enter a compelling project title" />
            {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Project Description *</Label>
            <Textarea
              id="description"
              {...register("description")}
              placeholder="Describe your business and what you'll use the funding for..."
              rows={6}
            />
            {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select value={category} onValueChange={(value) => setValue("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Technology">Technology</SelectItem>
                <SelectItem value="Retail">Retail</SelectItem>
                <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                <SelectItem value="Healthcare">Healthcare</SelectItem>
                <SelectItem value="Education">Education</SelectItem>
                <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                <SelectItem value="Services">Services</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
          </div>
        </div>
      )}

      {/* Step 2: Funding */}
      {currentStep === 2 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="goalAmount">Funding Goal (USD) *</Label>
            <Input
              id="goalAmount"
              type="number"
              {...register("goalAmount", { valueAsNumber: true })}
              placeholder="50000"
              min="1000"
              step="1000"
            />
            {errors.goalAmount && <p className="text-sm text-destructive">{errors.goalAmount.message}</p>}
            <p className="text-xs text-muted-foreground">Minimum: $1,000</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Campaign Duration (Days) *</Label>
            <Input
              id="duration"
              type="number"
              {...register("duration", { valueAsNumber: true })}
              placeholder="30"
              min="7"
              max="365"
            />
            {errors.duration && <p className="text-sm text-destructive">{errors.duration.message}</p>}
            <p className="text-xs text-muted-foreground">Between 7 and 365 days</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="roi">Expected ROI (%) *</Label>
            <Input
              id="roi"
              type="number"
              {...register("roi", { valueAsNumber: true })}
              placeholder="15"
              min="1"
              max="100"
              step="0.1"
            />
            {errors.roi && <p className="text-sm text-destructive">{errors.roi.message}</p>}
            <p className="text-xs text-muted-foreground">Expected return on investment percentage</p>
          </div>
        </div>
      )}

      {/* Step 3: Location */}
      {currentStep === 3 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="location">Business Location *</Label>
            <Input id="location" {...register("location")} placeholder="City, State" />
            {errors.location && <p className="text-sm text-destructive">{errors.location.message}</p>}
          </div>

          <div className="rounded-lg border border-border bg-muted/50 p-4">
            <h3 className="mb-2 font-semibold">Next Steps</h3>
            <p className="text-sm text-muted-foreground">
              After creating your project, you'll be able to upload videos and images to make your campaign more
              engaging.
            </p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <Button type="button" variant="outline" onClick={handlePrev} disabled={currentStep === 1}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>

        {currentStep < steps.length ? (
          <Button type="button" onClick={handleNext}>
            Next
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Project"}
          </Button>
        )}
      </div>
    </form>
  )
}
