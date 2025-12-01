"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapPin, TrendingUp, Users } from "lucide-react"
import { formatCurrency, formatPercentage, formatRelativeTime } from "@/lib/utils/format"
import { calculateFundingPercentage } from "@/lib/utils/calculations"
import type { Project } from "@/lib/types"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const fundingPercentage = calculateFundingPercentage(project.raisedAmount, project.goalAmount)

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group overflow-hidden rounded-lg border border-border bg-card transition-all hover:shadow-lg hover:scale-[1.02]">
        {/* Image/Video Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-muted">
          {project.images?.[0] ? (
            <img
              src={project.images[0] || "/placeholder.svg"}
              alt={project.title}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="text-muted-foreground">No image</span>
            </div>
          )}
          <div className="absolute top-2 right-2 flex gap-2">
            <Badge variant="secondary" className="text-xs">
              {project.category}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Title & Description */}
          <div className="space-y-1">
            <h3 className="font-semibold line-clamp-1 text-balance">{project.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2 text-pretty">{project.description}</p>
          </div>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {project.location}
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              {formatPercentage(project.roi)} ROI
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {project.investorCount || 0}
            </span>
          </div>

          {/* Funding Progress */}
          <div className="space-y-2">
            <Progress value={fundingPercentage} className="h-2" />
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold">{formatCurrency(project.raisedAmount)}</span>
              <span className="text-muted-foreground">{formatPercentage(fundingPercentage, 0)}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Goal: {formatCurrency(project.goalAmount)} • {formatRelativeTime(project.createdAt)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}
