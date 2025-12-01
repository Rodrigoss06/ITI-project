"use client"

import useSWR from "swr"
import { getAdminStats, getAllUsers, getAllProjects } from "@/lib/api/admin"
import { StatsGrid } from "@/components/admin/stats-grid"
import { UsersTable } from "@/components/admin/users-table"
import { ProjectsTable } from "@/components/admin/projects-table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2 } from "lucide-react"

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useSWR("/admin/stats", getAdminStats)

  const { data: usersData, isLoading: usersLoading } = useSWR("/admin/users", () => getAllUsers({ limit: 50 }))

  const { data: projectsData, isLoading: projectsLoading } = useSWR("/admin/projects", () =>
    getAllProjects({ limit: 50 }),
  )

  if (statsLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage users, projects, and platform settings</p>
        </div>

        {/* Stats */}
        {stats && <StatsGrid stats={stats} />}

        {/* Tables */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-4">
            <h2 className="text-2xl font-bold">User Management</h2>
            {usersLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : usersdata ? (
              <UsersTable users={usersData.data} />
            ) : (
              <p className="text-muted-foreground">No users found</p>
            )}
          </TabsContent>

          <TabsContent value="projects" className="space-y-4">
            <h2 className="text-2xl font-bold">Project Management</h2>
            {projectsLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : projectsdata ? (
              <ProjectsTable projects={projectsData.data} />
            ) : (
              <p className="text-muted-foreground">No projects found</p>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
