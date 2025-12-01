"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, DollarSign, Target } from "lucide-react"
import { formatCurrency } from "@/lib/utils/format"
import { calculateFundingPercentage } from "@/lib/utils/calculations"
import type { Pool } from "@/lib/types"

interface PoolCardProps {
  pool: Pool
}

export function PoolCard({ pool }: PoolCardProps) {
  const fundingPercentage = calculateFundingPercentage(pool.collectedAmount, pool.targetAmount)

  return (
    <Link href={`/pools/${pool.id}`}>
      <Card className="p-6 transition-all hover:shadow-lg hover:scale-[1.02]">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1 space-y-1">
              <h3 className="font-semibold line-clamp-1">{pool.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2 text-pretty">{pool.description}</p>
            </div>
            <Badge variant={pool.status === "OPEN" ? "default" : pool.status === "ACTIVE" ? "secondary" : "outline"}>
              {pool.status}
            </Badge>
          </div>

          {/* Members */}
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {pool.members?.slice(0, 3).map((member, index) => (
                <Avatar key={member.id} className="h-8 w-8 border-2 border-background">
                  <AvatarFallback className="bg-primary/10 text-xs">
                    {member.user?.firstName?.[0]}
                    {member.user?.lastName?.[0]}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {pool.members?.length || 0}/{pool.maxMembers} members
            </span>
          </div>

          {/* Funding Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1 text-muted-foreground">
                <DollarSign className="h-3 w-3" />
                Collected
              </span>
              <span className="font-semibold">{formatCurrency(pool.collectedAmount)}</span>
            </div>
            <Progress value={fundingPercentage} className="h-2" />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Target className="h-3 w-3" />
                Goal: {formatCurrency(pool.targetAmount)}
              </span>
              <span>Min: {formatCurrency(pool.minContribution)}</span>
            </div>
          </div>

          {/* Creator */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="h-3 w-3" />
            Created by {pool.creator?.firstName} {pool.creator?.lastName}
          </div>
        </div>
      </Card>
    </Link>
  )
}
