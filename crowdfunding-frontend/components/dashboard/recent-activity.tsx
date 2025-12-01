"use client"

import { Card } from "@/components/ui/card"
import { formatCurrency, formatRelativeTime } from "@/lib/utils/format"
import type { Investment } from "@/lib/types"
import { DollarSign, TrendingUp } from "lucide-react"

interface RecentActivityProps {
  investments: Investment[]
}

export function RecentActivity({ investments }: RecentActivityProps) {
  const recentInvestments = investments
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  if (recentInvestments.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="mb-4 text-lg font-semibold">Recent Activity</h3>
        <p className="text-sm text-muted-foreground">No recent activity</p>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Recent Activity</h3>
      <div className="space-y-4">
        {recentInvestments.map((investment) => (
          <div key={investment.id} className="flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium line-clamp-1">Invested in {investment.project?.title}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{formatCurrency(investment.amount)}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  {investment.project?.roi}% ROI
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{formatRelativeTime(investment.createdAt)}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
