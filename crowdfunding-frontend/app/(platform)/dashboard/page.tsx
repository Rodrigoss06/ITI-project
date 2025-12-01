"use client"

import useSWR from "swr"
import { getMyInvestments } from "@/lib/api/investments"
import { MetricsGrid } from "@/components/dashboard/metrics-grid"
import { PortfolioChart } from "@/components/dashboard/portfolio-chart"
import { InvestmentList } from "@/components/dashboard/investment-list"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { calculateExpectedReturn } from "@/lib/utils/calculations"
import type { Investment } from "@/lib/types"
import { Loader2 } from "lucide-react"
import { PageTransition } from "@/components/ui/page-transition"

export default function DashboardPage() {
  const { data, error, isLoading } = useSWR<{ data: Investment[] }>("/investments/my", getMyInvestments)

  const investments = data || []

  // Calculate metrics
  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0)
  const activeInvestments = investments.filter((inv) => inv.status === "ACTIVE").length
  const expectedReturns = investments.reduce((sum, inv) => {
    return sum + calculateExpectedReturn(inv.amount, inv.project?.roi || 0)
  }, 0)
  const averageROI =
    investments.length > 0 ? investments.reduce((sum, inv) => sum + (inv.project?.roi || 0), 0) / investments.length : 0

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error) {
    return (
      <PageTransition>
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Failed to load dashboard</h2>
            <p className="text-muted-foreground">Please try again later</p>
          </div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Investment Dashboard</h1>
          <p className="text-muted-foreground">Track your investments and performance</p>
        </div>

        {/* Metrics */}
        <MetricsGrid
          totalInvested={totalInvested}
          activeInvestments={activeInvestments}
          expectedReturns={expectedReturns}
          averageROI={averageROI}
        />

        {/* Charts & Activity */}
        <div className="grid gap-6 lg:grid-cols-2">
          <PortfolioChart investments={investments} />
          <RecentActivity investments={investments} />
        </div>

        {/* Investment List */}
        <div>
          <h2 className="mb-4 text-2xl font-bold">All Investments</h2>
          <InvestmentList investments={investments} />
        </div>
      </div>
    </PageTransition>
  )
}
