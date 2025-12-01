"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { joinPool } from "@/lib/api/pools"
import { formatCurrency } from "@/lib/utils/format"
import { DollarSign } from "lucide-react"
import { mutate } from "swr"
import type { Pool } from "@/lib/types"
import { toast } from "sonner"

interface JoinPoolFormProps {
  pool: Pool
  onSuccess?: () => void
}

export function JoinPoolForm({ pool, onSuccess }: JoinPoolFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const joinPoolSchema = z.object({
    contribution: z
      .number()
      .min(pool.minContribution, `Minimum contribution is ${formatCurrency(pool.minContribution)}`)
      .max(pool.targetAmount - pool.collectedAmount, "Contribution exceeds remaining pool capacity"),
  })

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(joinPoolSchema),
    defaultValues: { contribution: pool.minContribution },
  })

  const contribution = watch("contribution")

  const onSubmit = async (data: { contribution: number }) => {
    setIsSubmitting(true)
    setError(null)

    try {
      await joinPool(pool.id, data)
      mutate(`/pools/${pool.id}`)
      mutate("/pools")
      toast.success("Joined pool successfully!", {
        description: `You contributed ${formatCurrency(data.contribution)} to ${pool.name}`,
      })
      onSuccess?.()
    } catch (err: any) {
      setError(err.message || "Failed to join pool")
      toast.error("Failed to join pool", {
        description: err.message || "Please try again later",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="contribution">Your Contribution</Label>
        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="contribution"
            type="number"
            step="100"
            {...register("contribution", { valueAsNumber: true })}
            className="pl-9"
            placeholder="Enter amount"
          />
        </div>
        {errors.contribution && <p className="text-sm text-destructive">{errors.contribution.message}</p>}
      </div>

      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <h3 className="mb-3 font-semibold">Contribution Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Your Contribution</span>
            <span className="font-semibold">{formatCurrency(contribution)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Pool Collected</span>
            <span className="font-semibold">{formatCurrency(pool.collectedAmount)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-2">
            <span className="font-semibold">New Total</span>
            <span className="text-lg font-bold text-primary">
              {formatCurrency(pool.collectedAmount + contribution)}
            </span>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
        {isSubmitting ? "Joining..." : "Join Pool"}
      </Button>
    </form>
  )
}
