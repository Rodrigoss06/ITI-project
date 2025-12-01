"use client"

import { Card } from "@/components/ui/card"
import { DollarSign, TrendingUp, Briefcase, Target } from "lucide-react"
import { formatCurrency, formatPercentage } from "@/lib/utils/format"

interface MetricsGridProps {
  totalInvested: number
  activeInvestments: number
  expectedReturns: number
  averageROI: number
}

export function MetricsGrid({ totalInvested, activeInvestments, expectedReturns, averageROI }: MetricsGridProps) {
  const metrics = [
    {
      label: "Total Invested",
      value: formatCurrency(totalInvested),
      icon: DollarSign,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Active Investments",
      value: activeInvestments.toString(),
      icon: Briefcase,
      color: "text-blue-600",
      bgColor: "bg-blue-600/10",
    },
    {
      label: "Expected Returns",
      value: formatCurrency(expectedReturns),
      icon: TrendingUp,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      label: "Average ROI",
      value: formatPercentage(averageROI),
      icon: Target,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
