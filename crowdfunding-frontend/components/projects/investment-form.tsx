"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { investmentSchema, type InvestmentInput } from "@/lib/utils/validators"
import { createInvestment } from "@/lib/api/investments"
import { formatCurrency, formatPercentage } from "@/lib/utils/format"
import { calculateExpectedReturn } from "@/lib/utils/calculations"
import type { Project } from "@/lib/types"
import { DollarSign, TrendingUp } from "lucide-react"
import { mutate } from "swr"
import { toast } from "sonner"

interface InvestmentFormProps {
  project: Project
  onSuccess?: () => void
}

export function InvestmentForm({ project, onSuccess }: InvestmentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<InvestmentInput>({
    resolver: zodResolver(investmentSchema),
    defaultValues: { amount: 100 },
  })

  const amount = watch("amount")
  const expectedReturn = calculateExpectedReturn(amount, project.roi)

  const onSubmit = async (data: InvestmentInput) => {
    setIsSubmitting(true)
    setError(null)

    try {
      await createInvestment(project.id, data)
      mutate("/projects")
      mutate(`/projects/${project.id}`)
      toast.success("Investment successful!", {
        description: `You invested ${formatCurrency(data.amount)} in ${project.title}`,
      })
      onSuccess?.()
    } catch (err: any) {
      setError(err.message || "Failed to create investment")
      toast.error("Investment failed", {
        description: err.message || "Please try again later",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Amount Input */}
      <div className="space-y-2">
        <Label htmlFor="amount">Investment Amount</Label>
        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="amount"
            type="number"
            step="100"
            min="100"
            {...register("amount", { valueAsNumber: true })}
            className="pl-9"
            placeholder="Enter amount"
          />
        </div>
        {errors.amount && <p className="text-sm text-destructive">{errors.amount.message}</p>}
      </div>

      {/* Investment Summary */}
      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <h3 className="mb-3 font-semibold">Investment Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Investment Amount</span>
            <span className="font-semibold">{formatCurrency(amount)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Expected ROI</span>
            <span className="font-semibold text-success">{formatPercentage(project.roi)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-2">
            <span className="font-semibold">Expected Return</span>
            <span className="flex items-center gap-1 text-lg font-bold text-success">
              <TrendingUp className="h-4 w-4" />
              {formatCurrency(expectedReturn)}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Profit: {formatCurrency(expectedReturn - amount)}</p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Submit Button */}
      <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
        {isSubmitting ? "Processing..." : "Confirm Investment"}
      </Button>

      <p className="text-xs text-muted-foreground text-center">By investing, you agree to our terms and conditions</p>
    </form>
  )
}
