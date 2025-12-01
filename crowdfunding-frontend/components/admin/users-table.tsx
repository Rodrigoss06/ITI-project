"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { updateUserRole } from "@/lib/api/admin"
import { formatDate } from "@/lib/utils/format"
import type { User } from "@/lib/types"
import { Shield } from "lucide-react"
import { mutate } from "swr"

interface UsersTableProps {
  users: User[]
}

export function UsersTable({ users }: UsersTableProps) {
  const [updatingUserId, setUpdatingUserId] = useState<number | null>(null)

  const handleRoleChange = async (userId: number, role: "USER" | "CREATOR" | "ADMIN") => {
    setUpdatingUserId(userId)
    try {
      await updateUserRole(userId, role)
      mutate("/admin/users")
    } catch (error) {
      console.error("Failed to update role:", error)
    } finally {
      setUpdatingUserId(null)
    }
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold">User</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Email</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Role</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">KYC Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Joined</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-muted/30">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold">
                      {user.firstName?.[0]}
                      {user.lastName?.[0]}
                    </div>
                    <div>
                      <p className="font-medium">
                        {user.firstName} {user.lastName}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm">{user.email}</p>
                </td>
                <td className="px-6 py-4">
                  <Badge
                    variant={user.role === "ADMIN" ? "destructive" : user.role === "CREATOR" ? "default" : "secondary"}
                  >
                    {user.role}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={user.isKYCVerified ? "default" : "secondary"} className="gap-1">
                    {user.isKYCVerified && <Shield className="h-3 w-3" />}
                    {user.isKYCVerified ? "Verified" : "Pending"}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-muted-foreground">{formatDate(user.createdAt)}</p>
                </td>
                <td className="px-6 py-4">
                  <Select
                    value={user.role}
                    onValueChange={(value) => handleRoleChange(user.id, value as "USER" | "CREATOR" | "ADMIN")}
                    disabled={updatingUserId === user.id}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USER">User</SelectItem>
                      <SelectItem value="CREATOR">Creator</SelectItem>
                      <SelectItem value="ADMIN">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
