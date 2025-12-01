"use client"

import { Card } from "@/components/ui/card"
import { Users, Briefcase, DollarSign, TrendingUp, CheckCircle, Clock } from "lucide-react"
import { formatCurrency, formatCompactNumber } from "@/lib/utils/format"

interface StatsGridProps {
  stats: {
    totalUsers: number
    totalProjects: number
    totalInvestments: number
    totalRevenue: number
    activeProjects: number
    pendingKYC: number
  }
}

export function StatsGrid({ stats }: StatsGridProps) {
  const metrics = [
    {
      label: "Total Users",
      value: formatCompactNumber(stats.totalUsers),
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-600/10",
    },
    {
      label: "Total Projects",
      value: formatCompactNumber(stats.totalProjects),
      icon: Briefcase,
      color: "text-purple-600",
      bgColor: "bg-purple-600/10",
    },
    {
      label: "Total Investments",
      value: formatCompactNumber(stats.totalInvestments),
      icon: DollarSign,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      label: "Total Revenue",
      value: formatCurrency(stats.totalRevenue),
      icon: TrendingUp,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Active Projects",
      value: formatCompactNumber(stats.activeProjects),
      icon: CheckCircle,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      label: "Pending KYC",
      value: formatCompactNumber(stats.pendingKYC),
      icon: Clock,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <Card key={metric.label} className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-bold">{metric.value}</p>
              </div>
              <div className={`rounded-lg ${metric.bgColor} p-3`}>
                <Icon className={`h-6 w-6 ${metric.color}`} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
