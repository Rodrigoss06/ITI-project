"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MapPin, TrendingUp, Calendar, DollarSign, Target } from "lucide-react"
import { formatCurrency, formatPercentage, formatDate } from "@/lib/utils/format"
import { calculateFundingPercentage } from "@/lib/utils/calculations"
import { InvestmentForm } from "./investment-form"

// ✅ Tipo mínimo basado en lo que REALMENTE devuelve tu backend
type BasicProject = {
  id: number
  title: string
  description: string
  goalAmount: number
  raisedAmount: number
  roi: number
  location: string
  status: string
  createdAt: string
}

interface ProjectDetailProps {
  project: BasicProject
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false)

  const fundingPercentage = calculateFundingPercentage(
    project.raisedAmount,
    project.goalAmount,
  )

  // Normalizamos status solo para mostrar bonito
  const normalizedStatus = (project.status || "").toUpperCase()

  // Por ahora consideramos “activo” cuando el backend manda "active"
  const isActive =
    project.status === "active" || project.status === "ACTIVE"

  return (
    <div className="space-y-8">
      {/* Header básico */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={isActive ? "default" : "secondary"}>
            {normalizedStatus || "ACTIVE"}
          </Badge>
        </div>

        <h1 className="text-3xl font-bold text-balance">{project.title}</h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {project.location}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {formatDate(project.createdAt)}
          </span>
        </div>
      </div>

      {/* Funding Stats (solo con lo que tenemos) */}
      <div className="rounded-lg border border-border bg-card p-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              Raised Amount
            </div>
            <p className="text-2xl font-bold">
              {formatCurrency(project.raisedAmount)}
            </p>
            <p className="text-sm text-muted-foreground">
              of {formatCurrency(project.goalAmount)} goal
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              Expected ROI
            </div>
            <p className="text-2xl font-bold text-success">
              {formatPercentage(project.roi)}
            </p>
            <p className="text-sm text-muted-foreground">
              Return on investment
            </p>
          </div>

          {/* Bloque “dummy” de tiempo mientras no tengamos endDate */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Time Remaining
            </div>
            <p className="text-2xl font-bold">N/A</p>
            <p className="text-sm text-muted-foreground">
              End date not specified
            </p>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">
              {formatPercentage(fundingPercentage, 0)} funded
            </span>
            <span className="text-muted-foreground">
              <Target className="inline h-3 w-3" /> Goal:{" "}
              {formatCurrency(project.goalAmount)}
            </span>
          </div>
          <Progress value={fundingPercentage} className="h-3" />
        </div>

        <Button
          className="mt-6 w-full"
          size="lg"
          onClick={() => setIsInvestModalOpen(true)}
          disabled={!isActive}
        >
          <DollarSign className="mr-2 h-5 w-5" />
          Invest Now
        </Button>
      </div>

      {/* Description */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">About This Project</h2>
        <p className="leading-relaxed text-muted-foreground text-pretty">
          {project.description}
        </p>
      </div>

      {/* Por ahora SIN video, imágenes ni creator, 
          porque tu backend no manda esos campos todavía */}

      {/* Investment Modal */}
      <Dialog open={isInvestModalOpen} onOpenChange={setIsInvestModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invest in {project.title}</DialogTitle>
          </DialogHeader>
          <InvestmentForm
            project={project as any} // 👈 cast rápido mientras ajustas tipos
            onSuccess={() => setIsInvestModalOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
