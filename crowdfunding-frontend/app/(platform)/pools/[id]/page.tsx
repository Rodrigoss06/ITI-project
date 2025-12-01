"use client"

import { use, useState } from "react"
import useSWR from "swr"
import { getPoolById } from "@/lib/api/pools"
import { JoinPoolForm } from "@/components/pools/join-pool-form"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ArrowLeft, Loader2, Users, DollarSign, Target, UserPlus } from "lucide-react"
import Link from "next/link"
import { formatCurrency, formatDate } from "@/lib/utils/format"
import { calculateFundingPercentage } from "@/lib/utils/calculations"
import { useAuth } from "@/lib/hooks/use-auth"

interface PoolDetailPageProps {
  params: Promise<{ id: string }>
}

export default function PoolDetailPage({ params }: PoolDetailPageProps) {
  const { id } = use(params)
  const { user } = useAuth()
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false)

  const { data: pool, error, isLoading } = useSWR(`/pools/${id}`, () => getPoolById(id))

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !pool) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Pool not found</h2>
          <Button asChild className="mt-6">
            <Link href="/pools">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Pools
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  const fundingPercentage = calculateFundingPercentage(pool.collectedAmount, pool.targetAmount)
  const isMember = pool.members?.some((member) => member.userId === user?.id)

  return (
    <div className="container mx-auto px-4 py-8">
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/pools">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Pools
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h1 className="text-3xl font-bold">{pool.name}</h1>
                <p className="text-muted-foreground">
                  Created by {pool.creator?.firstName} {pool.creator?.lastName}
                </p>
              </div>
              <Badge variant={pool.status === "OPEN" ? "default" : pool.status === "ACTIVE" ? "secondary" : "outline"}>
                {pool.status}
              </Badge>
            </div>
            <p className="leading-relaxed text-muted-foreground text-pretty">{pool.description}</p>
          </div>

          {/* Stats */}
          <Card className="p-6">
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    Collected
                  </div>
                  <p className="text-2xl font-bold">{formatCurrency(pool.collectedAmount)}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Target className="h-4 w-4" />
                    Target
                  </div>
                  <p className="text-2xl font-bold">{formatCurrency(pool.targetAmount)}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    Members
                  </div>
                  <p className="text-2xl font-bold">
                    {pool.members?.length || 0}/{pool.maxMembers}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-semibold">{fundingPercentage.toFixed(0)}%</span>
                </div>
                <Progress value={fundingPercentage} className="h-3" />
              </div>

              <div className="grid gap-4 text-sm md:grid-cols-2">
                <div>
                  <span className="text-muted-foreground">Min Contribution:</span>
                  <span className="ml-2 font-semibold">{formatCurrency(pool.minContribution)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Created:</span>
                  <span className="ml-2 font-semibold">{formatDate(pool.createdAt)}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Members List */}
          <Card className="p-6">
            <h2 className="mb-4 text-xl font-bold">Pool Members</h2>
            {pool.members && pool.members.length > 0 ? (
              <div className="space-y-3">
                {pool.members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between rounded-lg border border-border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10">
                          {member.user?.firstName?.[0]}
                          {member.user?.lastName?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {member.user?.firstName} {member.user?.lastName}
                        </p>
                        <p className="text-xs text-muted-foreground">Joined {formatDate(member.joinedAt)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(member.contribution)}</p>
                      <p className="text-xs text-muted-foreground">
                        {((member.contribution / pool.collectedAmount) * 100).toFixed(1)}% share
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No members yet</p>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {!isMember && pool.status === "OPEN" && (
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Join This Pool</h3>
              <Button onClick={() => setIsJoinModalOpen(true)} className="w-full" size="lg">
                <UserPlus className="mr-2 h-5 w-5" />
                Join Pool
              </Button>
            </Card>
          )}

          {isMember && (
            <Card className="border-success/20 bg-success/5 p-6">
              <h3 className="mb-2 font-semibold text-success">You're a member!</h3>
              <p className="text-sm text-muted-foreground">You're part of this investment pool</p>
            </Card>
          )}

          <Card className="p-6">
            <h3 className="mb-3 font-semibold">How It Works</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Join the pool by contributing funds</li>
              <li>• Pool members vote on investment decisions</li>
              <li>• Returns are distributed proportionally</li>
              <li>• Leave anytime before investment</li>
            </ul>
          </Card>
        </div>
      </div>

      {/* Join Modal */}
      <Dialog open={isJoinModalOpen} onOpenChange={setIsJoinModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Join {pool.name}</DialogTitle>
          </DialogHeader>
          <JoinPoolForm pool={pool} onSuccess={() => setIsJoinModalOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}
