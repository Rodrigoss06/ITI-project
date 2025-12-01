"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatCurrency, formatDate, formatPercentage } from "@/lib/utils/format"
import { calculateExpectedReturn } from "@/lib/utils/calculations"
import type { Investment } from "@/lib/types"
import Link from "next/link"
import { ExternalLink, TrendingUp } from "lucide-react"

interface InvestmentListProps {
  investments: Investment[]
}

export function InvestmentList({ investments }: InvestmentListProps) {
  if (investments.length === 0) {
    return (
      <Card className="p-8">
        <div className="text-center">
          <h3 className="text-lg font-semibold">No investments yet</h3>
          <p className="mt-2 text-muted-foreground">Start investing in projects to see them here</p>
          <Button asChild className="mt-4">
            <Link href="/discover">Discover Projects</Link>
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold">Project</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">ROI</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Expected Return</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Date</th>
              <th className="px-6 py-3 text-left text-xs font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {investments.map((investment) => {
              const expectedReturn = calculateExpectedReturn(investment.amount, investment.project?.roi || 0)
              return (
                <tr key={investment.id} className="hover:bg-muted/30">
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="font-medium line-clamp-1">{investment.project?.title}</p>
                      <p className="text-xs text-muted-foreground">{investment.project?.category}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold">{formatCurrency(investment.amount)}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-success">
                      <TrendingUp className="h-3 w-3" />
                      <span className="font-semibold">{formatPercentage(investment.project?.roi || 0)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-success">{formatCurrency(expectedReturn)}</p>
                    <p className="text-xs text-muted-foreground">
                      +{formatCurrency(expectedReturn - investment.amount)}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        investment.status === "COMPLETED"
                          ? "default"
                          : investment.status === "PENDING"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {investment.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">{formatDate(investment.createdAt)}</p>
                  </td>
                  <td className="px-6 py-4">
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/projects/${investment.projectId}`}>
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
