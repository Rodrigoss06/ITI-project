"use client"

import { Card } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import type { Investment } from "@/lib/types"
import { formatCurrency } from "@/lib/utils/format"

interface PortfolioChartProps {
  investments: Investment[]
}

export function PortfolioChart({ investments }: PortfolioChartProps) {
  // Group investments by project category
  const categoryData = investments.reduce(
    (acc, investment) => {
      const category = investment.project?.category || "Other"
      if (!acc[category]) {
        acc[category] = 0
      }
      acc[category] += investment.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const chartData = Object.entries(categoryData).map(([name, value]) => ({
    name,
    value,
  }))

  const COLORS = [
    "hsl(var(--primary))",
    "hsl(var(--success))",
    "hsl(var(--warning))",
    "hsl(var(--destructive))",
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
  ]

  if (chartData.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="mb-4 text-lg font-semibold">Portfolio Diversification</h3>
        <div className="flex h-64 items-center justify-center text-muted-foreground">No investments yet</div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Portfolio Diversification</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}
