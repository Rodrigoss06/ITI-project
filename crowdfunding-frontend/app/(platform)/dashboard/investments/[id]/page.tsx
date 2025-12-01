"use client"

import { use } from "react"
import useSWR from "swr"
import { getInvestmentById } from "@/lib/api/investments"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { formatCurrency, formatDate, formatPercentage } from "@/lib/utils/format"
import { calculateExpectedReturn } from "@/lib/utils/calculations"
import { ArrowLeft, Loader2, ExternalLink, TrendingUp } from "lucide-react"
import Link from "next/link"

interface InvestmentDetailPageProps {
  params: Promise<{ id: string }>
}

export default function InvestmentDetailPage({ params }: InvestmentDetailPageProps) {
  const { id } = use(params)

  const { data, error, isLoading } = useSWR(`/investments/${id}`, () => getInvestmentById(id))

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Investment not found</h2>
          <Button asChild className="mt-6">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  const investment = data
  const expectedReturn = calculateExpectedReturn(investment.amount, investment.project?.roi || 0)

  return (
    <div className="container mx-auto px-4 py-8">
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
      </Button>

      <div className="space-y-6">
        <Card className="p-6">
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h1 className="text-2xl font-bold">Investment Details</h1>
                <p className="text-muted-foreground">ID: {investment.id}</p>
              </div>
              <Badge
                variant={
                  investment.status === "COMPLETED"
                    ? "default"
                    : investment.status === "PENDING"
                      ? "secondary"
                      : "outline"
                }
              >
                {investment.status}
              </Badge>
            </div>

            <Separator />

            {/* Investment Amount */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Investment Amount</p>
                <p className="text-3xl font-bold">{formatCurrency(investment.amount)}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Expected Return</p>
                <p className="text-3xl font-bold text-success">{formatCurrency(expectedReturn)}</p>
                <p className="text-sm text-muted-foreground">
                  Profit: +{formatCurrency(expectedReturn - investment.amount)}
                </p>
              </div>
            </div>

            <Separator />

            {/* ROI */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Return on Investment (ROI)</p>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-success" />
                <p className="text-2xl font-bold text-success">{formatPercentage(investment.project?.roi || 0)}</p>
              </div>
            </div>

            <Separator />

            {/* Dates */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Investment Date</p>
                <p className="font-medium">{formatDate(investment.createdAt)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Last Updated</p>
                <p className="font-medium">{formatDate(investment.updatedAt)}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Project Info */}
        {investment.project && (
          <Card className="p-6">
            <h2 className="mb-4 text-xl font-bold">Project Information</h2>
            <div className="space-y-4">
              <div>
                <p className="font-semibold">{investment.project.title}</p>
                <p className="text-sm text-muted-foreground">{investment.project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{investment.project.category}</Badge>
                <Badge variant="outline">{investment.project.location}</Badge>
              </div>
              <Button asChild variant="outline">
                <Link href={`/projects/${investment.projectId}`}>
                  View Project Details
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
