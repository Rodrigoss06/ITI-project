"use client"

import { useState } from "react"
import useSWR from "swr"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { adminApi } from "@/lib/api/admin"
import type { KYCStatus } from "@/lib/types"
import { CheckCircle2, XCircle, Clock, Search, FileText } from "lucide-react"
import { formatDate } from "@/lib/utils/format"
import { toast } from "sonner"

export default function AdminKYCPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<KYCStatus | "all">("all")

  const { data: kycRequests, isLoading, mutate } = useSWR("/admin/kyc-requests", () => adminApi.getKYCRequests())

  const handleApprove = async (userId: string) => {
    try {
      await adminApi.approveKYC(userId)
      toast.success("KYC request approved")
      mutate()
    } catch (error) {
      toast.error("Failed to approve KYC request")
    }
  }

  const handleReject = async (userId: string, reason: string) => {
    try {
      await adminApi.rejectKYC(userId, reason)
      toast.success("KYC request rejected")
      mutate()
    } catch (error) {
      toast.error("Failed to reject KYC request")
    }
  }

  const filteredRequests = kycRequests?.filter((request) => {
    const matchesSearch =
      search === "" ||
      request.user.name?.toLowerCase().includes(search.toLowerCase()) ||
      request.user.email.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === "all" || request.status === filter
    return matchesSearch && matchesFilter
  })

  const getStatusBadge = (status: KYCStatus) => {
    switch (status) {
      case "APPROVED":
        return (
          <Badge className="bg-green-500">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            Approved
          </Badge>
        )
      case "REJECTED":
        return (
          <Badge variant="destructive">
            <XCircle className="mr-1 h-3 w-3" />
            Rejected
          </Badge>
        )
      default:
        return (
          <Badge variant="secondary">
            <Clock className="mr-1 h-3 w-3" />
            Pending
          </Badge>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">KYC Management</h1>
        <p className="text-muted-foreground">Review and manage KYC verification requests</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>KYC Requests</CardTitle>
          <CardDescription>Review user identity verification submissions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Tabs value={filter} onValueChange={(v) => setFilter(v as KYCStatus | "all")}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="PENDING">Pending</TabsTrigger>
                <TabsTrigger value="APPROVED">Approved</TabsTrigger>
                <TabsTrigger value="REJECTED">Rejected</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          ) : filteredRequests && filteredRequests.length > 0 ? (
            <div className="space-y-4">
              {filteredRequests.map((request) => (
                <Card key={request.id}>
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={request.user.profilePicture || "/placeholder.svg"} />
                        <AvatarFallback>
                          {request.user.name
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("") || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{request.user.name || "Unknown User"}</h3>
                        <p className="text-sm text-muted-foreground">{request.user.email}</p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <span>Submitted {formatDate(request.submittedAt)}</span>
                          {request.documents && (
                            <span className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              {request.documents.length} documents
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(request.status)}
                      {request.status === "PENDING" && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              const reason = prompt("Enter rejection reason:")
                              if (reason) handleReject(request.userId, reason)
                            }}
                          >
                            Reject
                          </Button>
                          <Button size="sm" onClick={() => handleApprove(request.userId)}>
                            Approve
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-semibold">No KYC requests found</h3>
              <p className="text-sm text-muted-foreground">
                {search ? "Try adjusting your search query" : "No pending KYC verification requests"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
