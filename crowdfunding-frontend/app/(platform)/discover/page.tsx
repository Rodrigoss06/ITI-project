"use client"

import { useState, useCallback } from "react"
import useSWR from "swr"
import { getProjects, searchProjects } from "@/lib/api/projects"
import { SearchBar } from "@/components/search/search-bar"
import { FilterPanel, type FilterState } from "@/components/search/filter-panel"
import { RankingTabs, type RankingCategory } from "@/components/search/ranking-tabs"
import { ProjectCard } from "@/components/projects/project-card"
import { ProjectCardSkeleton } from "@/components/loading/project-card-skeleton"
import { PageTransition } from "@/components/ui/page-transition"

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<FilterState>({})
  const [rankingCategory, setRankingCategory] = useState<RankingCategory>("most-funded")

  // Map ranking categories to API parameters
  const getRankingParams = (category: RankingCategory) => {
    switch (category) {
      case "most-funded":
        return { sortBy: "raisedAmount", sortOrder: "DESC" as const }
      case "highest-roi":
        return { sortBy: "roi", sortOrder: "DESC" as const }
      case "newly-listed":
        return { sortBy: "createdAt", sortOrder: "DESC" as const }
      case "nearly-complete":
        return { sortBy: "raisedAmount", sortOrder: "DESC" as const }
      case "trending":
        return { sortBy: "raisedAmount", sortOrder: "DESC" as const }
      default:
        return { sortBy: "createdAt", sortOrder: "DESC" as const }
    }
  }

  const rankingParams = getRankingParams(rankingCategory)

  // Build API query parameters
  const queryParams = {
    ...filters,
    ...rankingParams,
    limit: 50,
  }

  // Fetch data
  const { data, error, isLoading } = useSWR(
    searchQuery ? `/projects/search?query=${searchQuery}` : `/projects?${JSON.stringify(queryParams)}`,
    () => (searchQuery ? searchProjects(searchQuery, queryParams) : getProjects(queryParams)),
  )

  const projects = data || []

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query)
  }, [])

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters)
  }, [])

  return (
    <PageTransition className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 space-y-4">
          <div>
            <h1 className="text-3xl font-bold">Discover Projects</h1>
            <p className="text-muted-foreground">Explore investment opportunities across categories</p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <SearchBar
              onSearch={handleSearch}
              placeholder="Search by title, description, location..."
              className="flex-1"
            />
            <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
          </div>

          {/* Ranking Categories */}
          <RankingTabs value={rankingCategory} onValueChange={setRankingCategory} />
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Loading projects...</p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProjectCardSkeleton key={i} />
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="py-16 text-center">
            <h2 className="text-xl font-semibold">Failed to load projects</h2>
            <p className="text-muted-foreground">Please try again later</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="py-16 text-center">
            <h2 className="text-xl font-semibold">No projects found</h2>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Showing {projects.length} project{projects.length !== 1 ? "s" : ""}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  )
}
