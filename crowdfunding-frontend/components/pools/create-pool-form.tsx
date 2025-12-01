"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createPool } from "@/lib/api/pools"
import { useRouter } from "next/navigation"
import type { CreatePoolData } from "@/lib/types"

const createPoolSchema = z.object({
  name: z.string().min(5, "Name must be at least 5 characters").max(100),
  description: z.string().min(20, "Description must be at least 20 characters"),
  targetAmount: z.number().min(1000, "Target amount must be at least $1,000"),
  minContribution: z.number().min(100, "Minimum contribution must be at least $100"),
  maxMembers: z.number().min(2, "Must allow at least 2 members").max(50),
})

export function CreatePoolForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePoolData>({
    resolver: zodResolver(createPoolSchema),
    defaultValues: {
      minContribution: 100,
      maxMembers: 10,
    },
  })

  const onSubmit = async (data: CreatePoolData) => {
    setIsSubmitting(true)
    setError(null)

    try {
      const pool = await createPool(data)
      router.push(`/pools/${pool.id}`)
    } catch (err: any) {
      setError(err.message || "Failed to create pool")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Pool Name</Label>
        <Input id="name" {...register("name")} placeholder="e.g., Tech Startups Investment Group" />
        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Describe the purpose and goals of this investment pool..."
          rows={4}
        />
        {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="targetAmount">Target Amount (USD)</Label>
          <Input
            id="targetAmount"
            type="number"
            {...register("targetAmount", { valueAsNumber: true })}
            placeholder="10000"
            min="1000"
            step="1000"
          />
          {errors.targetAmount && <p className="text-sm text-destructive">{errors.targetAmount.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="minContribution">Min Contribution (USD)</Label>
          <Input
            id="minContribution"
            type="number"
            {...register("minContribution", { valueAsNumber: true })}
            placeholder="100"
            min="100"
            step="100"
          />
          {errors.minContribution && <p className="text-sm text-destructive">{errors.minContribution.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="maxMembers">Maximum Members</Label>
        <Input
          id="maxMembers"
          type="number"
          {...register("maxMembers", { valueAsNumber: true })}
          placeholder="10"
          min="2"
          max="50"
        />
        {errors.maxMembers && <p className="text-sm text-destructive">{errors.maxMembers.message}</p>}
      </div>

      {error && (
        <div className="rounded-lg border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
        {isSubmitting ? "Creating..." : "Create Pool"}
      </Button>
    </form>
  )
}
