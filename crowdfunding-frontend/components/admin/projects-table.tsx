"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { updateProjectStatus } from "@/lib/api/admin"
import { formatCurrency, formatDate } from "@/lib/utils/format"
import type { Project } from "@/lib/types"
import { mutate } from "swr"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

interface ProjectsTableProps {
  projects: Project[]
}

export function ProjectsTable({ projects }: ProjectsTableProps) {
  const [updatingProjectId, setUpdatingProjectId] = useState<number | null>(null)

  const handleStatusChange = async (projectId: number, status: string) => {
    setUpdatingProjectId(projectId)
    try {
      await updateProjectStatus(projectId, status)
      mutate("/admin/projects")
    } catch (error) {
      console.error("Failed to update status:", error)
    } finally {
      setUpdatingProjectId(null)
    }
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold">Project</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Creator</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Goal</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Raised</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Created</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {projects.map((project) => (
              <tr key={project.id} className="hover:bg-muted/30">
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <Link href={`/projects/${project.id}`} className="font-medium hover:underline line-clamp-1">
                      {project.title}
                    </Link>
                    <p className="text-xs text-muted-foreground">{project.category}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm">
                    {project.creator?.firstName} {project.creator?.lastName}
                  </p>
                </td>
                <td className="px-6 py-4">
                  <p className="font-semibold">{formatCurrency(project.goalAmount)}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="font-semibold text-success">{formatCurrency(project.raisedAmount)}</p>
                </td>
                <td className="px-6 py-4">
                  <Badge
                    variant={
                      project.status === "ACTIVE" ? "default" : project.status === "FUNDED" ? "secondary" : "outline"
                    }
                  >
                    {project.status}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-muted-foreground">{formatDate(project.createdAt)}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Select
                      value={project.status}
                      onValueChange={(value) => handleStatusChange(project.id, value)}
                      disabled={updatingProjectId === project.id}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DRAFT">Draft</SelectItem>
                        <SelectItem value="ACTIVE">Active</SelectItem>
                        <SelectItem value="FUNDED">Funded</SelectItem>
                        <SelectItem value="CLOSED">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                    <Link href={`/projects/${project.id}`}>
                      <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
