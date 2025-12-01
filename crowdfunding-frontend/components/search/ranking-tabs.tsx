"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, DollarSign, Clock, Target, Flame } from "lucide-react"

export type RankingCategory = "most-funded" | "highest-roi" | "newly-listed" | "nearly-complete" | "trending"

interface RankingTabsProps {
  value: RankingCategory
  onValueChange: (value: RankingCategory) => void
}

export function RankingTabs({ value, onValueChange }: RankingTabsProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onValueChange(v as RankingCategory)} className="w-full">
      <TabsList className="grid w-full grid-cols-5 h-auto">
        <TabsTrigger value="most-funded" className="flex-col gap-1 py-2">
          <DollarSign className="h-4 w-4" />
          <span className="text-xs">Most Funded</span>
        </TabsTrigger>
        <TabsTrigger value="highest-roi" className="flex-col gap-1 py-2">
          <TrendingUp className="h-4 w-4" />
          <span className="text-xs">Highest ROI</span>
        </TabsTrigger>
        <TabsTrigger value="newly-listed" className="flex-col gap-1 py-2">
          <Clock className="h-4 w-4" />
          <span className="text-xs">New</span>
        </TabsTrigger>
        <TabsTrigger value="nearly-complete" className="flex-col gap-1 py-2">
          <Target className="h-4 w-4" />
          <span className="text-xs">Near Goal</span>
        </TabsTrigger>
        <TabsTrigger value="trending" className="flex-col gap-1 py-2">
          <Flame className="h-4 w-4" />
          <span className="text-xs">Trending</span>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
