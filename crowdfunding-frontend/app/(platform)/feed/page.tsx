"use client"

import { useEffect, useRef, useState } from "react"
import useSWR from "swr"
import { getProjects } from "@/lib/api/projects"
import { VideoFeedCard } from "@/components/projects/video-feed-card"
import type { Project } from "@/lib/types"
import { Loader2 } from "lucide-react"
import { PageTransition } from "@/components/ui/page-transition"

export default function FeedPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const { data, error, isLoading } = useSWR<{ data: Project[] }>("/projects", () =>
    getProjects({ status: "ACTIVE", limit: 20 }),
  )

  const projects = data || []

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollTop = container.scrollTop
      const itemHeight = container.clientHeight
      const index = Math.round(scrollTop / itemHeight)
      setActiveIndex(index)
    }

    container.addEventListener("scroll", handleScroll)
    return () => container.removeEventListener("scroll", handleScroll)
  }, [])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error) {
    return (
      <PageTransition>
        <div className="flex h-screen items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-foreground">Failed to load projects</h2>
            <p className="text-muted-foreground">Please try again later</p>
          </div>
        </div>
      </PageTransition>
    )
  }

  if (projects.length === 0) {
    return (
      <PageTransition>
        <div className="flex h-screen items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-foreground">No projects available</h2>
            <p className="text-muted-foreground">Check back later for new investment opportunities</p>
          </div>
        </div>
      </PageTransition>
    )
  }

  return (
    <div
      ref={containerRef}
      className="h-screen snap-y snap-mandatory overflow-y-scroll"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {projects.map((project, index) => (
        <VideoFeedCard key={project.id} project={project} isActive={index === activeIndex} />
      ))}
    </div>
  )
}
