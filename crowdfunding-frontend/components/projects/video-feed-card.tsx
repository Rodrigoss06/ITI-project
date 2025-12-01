"use client"

import { useState } from "react"
import { VideoPlayer } from "./video-player"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Heart, Share2, DollarSign, MapPin, TrendingUp } from "lucide-react"
import { formatCurrency, formatPercentage } from "@/lib/utils/format"
import { calculateFundingPercentage } from "@/lib/utils/calculations"
import type { Project } from "@/lib/types"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface VideoFeedCardProps {
  project: Project
  isActive: boolean
}

export function VideoFeedCard({ project, isActive }: VideoFeedCardProps) {
  const [isSaved, setIsSaved] = useState(false)
  const fundingPercentage = calculateFundingPercentage(project.raisedAmount, project.goalAmount)

  const handleSave = () => {
    setIsSaved(!isSaved)
    // TODO: Call API to save/unsave project
  }

  const handleShare = () => {
    // TODO: Implement share functionality
    if (navigator.share) {
      navigator.share({
        title: project.title,
        text: project.description,
        url: window.location.origin + `/projects/${project.id}`,
      })
    }
  }

  return (
    <div className="relative h-screen w-full snap-start snap-always">
      {/* Video Background */}
      <VideoPlayer
        src={project.videoUrl || "/placeholder-video.mp4"}
        poster={project.images?.[0]}
        autoPlay={isActive}
        muted
        className="h-full w-full"
      />

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 pb-20">
        <div className="space-y-4">
          {/* Project Info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {project.category}
              </Badge>
              <Badge variant={project.status === "ACTIVE" ? "default" : "secondary"} className="text-xs">
                {project.status}
              </Badge>
            </div>

            <h2 className="text-2xl font-bold text-white text-balance">{project.title}</h2>

            <p className="line-clamp-2 text-sm text-white/90 text-pretty">{project.description}</p>

            <div className="flex items-center gap-3 text-sm text-white/80">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {project.location}
              </span>
              <span className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                {formatPercentage(project.roi)} ROI
              </span>
            </div>
          </div>

          {/* Funding Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-white">
              <span className="font-semibold">{formatCurrency(project.raisedAmount)}</span>
              <span className="text-white/80">of {formatCurrency(project.goalAmount)}</span>
            </div>
            <Progress value={fundingPercentage} className="h-2" />
            <p className="text-xs text-white/70">{formatPercentage(fundingPercentage, 0)} funded</p>
          </div>

          {/* Action Button */}
          <Link href={`/projects/${project.id}`}>
            <Button className="w-full gap-2" size="lg">
              <DollarSign className="h-5 w-5" />
              Invest Now
            </Button>
          </Link>
        </div>
      </div>

      {/* Side Actions */}
      <div className="absolute bottom-32 right-4 flex flex-col gap-4">
        <button onClick={handleSave} className="flex flex-col items-center gap-1 text-white">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm transition-colors hover:bg-black/60">
            <Heart className={cn("h-6 w-6", isSaved && "fill-red-500 text-red-500")} />
          </div>
          <span className="text-xs">Save</span>
        </button>

        <button onClick={handleShare} className="flex flex-col items-center gap-1 text-white">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm transition-colors hover:bg-black/60">
            <Share2 className="h-6 w-6" />
          </div>
          <span className="text-xs">Share</span>
        </button>

        {/* Creator Avatar */}
        <Link href={`/users/${project.creatorId}`}>
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-primary text-sm font-semibold text-primary-foreground">
            {project.creator?.firstName?.[0]}
            {project.creator?.lastName?.[0]}
          </div>
        </Link>
      </div>
    </div>
  )
}
