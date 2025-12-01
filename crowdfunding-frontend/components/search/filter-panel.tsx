"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { SlidersHorizontal } from "lucide-react"
import { formatPercentage } from "@/lib/utils/format"

export interface FilterState {
  status?: string
  location?: string
  minRoi?: number
  maxRoi?: number
  minAmount?: number
  maxAmount?: number
  sortBy?: string
  sortOrder?: "ASC" | "DESC"
}

interface FilterPanelProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
}

export function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  const handleReset = () => {
    onFilterChange({})
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filter Projects</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Status Filter */}
          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={filters.status || "all"}
              onValueChange={(value) =>
                onFilterChange({
                  ...filters,
                  status: value === "all" ? undefined : value,
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="FUNDED">Funded</SelectItem>
                <SelectItem value="CLOSED">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Location Filter */}
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={filters.location || ""}
              onChange={(e) => onFilterChange({ ...filters, location: e.target.value })}
              placeholder="Enter city or state"
            />
          </div>

          {/* ROI Range */}
          <div className="space-y-3">
            <Label>Expected ROI Range</Label>
            <div className="space-y-2">
              <Slider
                value={[filters.minRoi || 0, filters.maxRoi || 100]}
                min={0}
                max={100}
                step={1}
                onValueChange={([min, max]) => onFilterChange({ ...filters, minRoi: min, maxRoi: max })}
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{formatPercentage(filters.minRoi || 0)}</span>
                <span>{formatPercentage(filters.maxRoi || 100)}</span>
              </div>
            </div>
          </div>

          {/* Funding Amount Range */}
          <div className="space-y-3">
            <Label>Funding Goal Range</Label>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label htmlFor="minAmount" className="text-xs">
                  Min Amount
                </Label>
                <Input
                  id="minAmount"
                  type="number"
                  value={filters.minAmount || ""}
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      minAmount: Number(e.target.value),
                    })
                  }
                  placeholder="0"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="maxAmount" className="text-xs">
                  Max Amount
                </Label>
                <Input
                  id="maxAmount"
                  type="number"
                  value={filters.maxAmount || ""}
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      maxAmount: Number(e.target.value),
                    })
                  }
                  placeholder="No limit"
                />
              </div>
            </div>
          </div>

          {/* Sort Options */}
          <div className="space-y-2">
            <Label>Sort By</Label>
            <Select
              value={filters.sortBy || "createdAt"}
              onValueChange={(value) => onFilterChange({ ...filters, sortBy: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sort by..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="createdAt">Date Created</SelectItem>
                <SelectItem value="raisedAmount">Amount Raised</SelectItem>
                <SelectItem value="roi">ROI</SelectItem>
                <SelectItem value="goalAmount">Goal Amount</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Sort Order</Label>
            <Select
              value={filters.sortOrder || "DESC"}
              onValueChange={(value) =>
                onFilterChange({
                  ...filters,
                  sortOrder: value as "ASC" | "DESC",
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DESC">Descending</SelectItem>
                <SelectItem value="ASC">Ascending</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button onClick={handleReset} variant="outline" className="flex-1 bg-transparent">
              Reset
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
