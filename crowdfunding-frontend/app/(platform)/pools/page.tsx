"use client"

import { useState } from "react"
import useSWR from "swr"
import { getPools } from "@/lib/api/pools"
import { PoolCard } from "@/components/pools/pool-card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlusCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import type { Pool } from "@/lib/types"

export default function PoolsPage() {
  const [statusFilter, setStatusFilter] = useState<string>("OPEN")

  const { data, error, isLoading } = useSWR<{ data: Pool[] }>(`/pools?status=${statusFilter}`, () =>
    getPools({ status: statusFilter, limit: 50 }),
  )

  const pools = data || []

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Investment Pools</h1>
            <p className="text-muted-foreground">Join forces with other investors to fund larger projects</p>
          </div>
          <Button asChild>
            <Link href="/pools/create">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Pool
            </Link>
          </Button>
        </div>

        {/* Filter Tabs */}
        <Tabs value={statusFilter} onValueChange={setStatusFilter}>
          <TabsList>
            <TabsTrigger value="OPEN">Open</TabsTrigger>
            <TabsTrigger value="ACTIVE">Active</TabsTrigger>
            <TabsTrigger value="CLOSED">Closed</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Results */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="py-16 text-center">
            <h2 className="text-xl font-semibold">Failed to load pools</h2>
            <p className="text-muted-foreground">Please try again later</p>
          </div>
        ) : pools.length === 0 ? (
          <div className="py-16 text-center">
            <h2 className="text-xl font-semibold">No pools found</h2>
            <p className="text-muted-foreground">
              {statusFilter === "OPEN"
                ? "Be the first to create an investment pool"
                : `No ${statusFilter.toLowerCase()} pools available`}
            </p>
            <Button asChild className="mt-4">
              <Link href="/pools/create">Create Pool</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pools.map((pool) => (
              <PoolCard key={pool.id} pool={pool} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
