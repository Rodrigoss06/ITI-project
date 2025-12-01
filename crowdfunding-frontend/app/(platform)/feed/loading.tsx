import { Skeleton } from "@/components/ui/skeleton"

export default function FeedLoading() {
  return (
    <div className="flex h-screen items-center justify-center bg-black">
      <div className="relative h-full w-full max-w-md">
        <Skeleton className="h-full w-full bg-zinc-800" />

        {/* Overlay skeleton */}
        <div className="absolute inset-0 flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-32 bg-zinc-700" />
            <Skeleton className="h-10 w-10 rounded-full bg-zinc-700" />
          </div>

          <div className="space-y-4">
            <Skeleton className="h-6 w-3/4 bg-zinc-700" />
            <Skeleton className="h-4 w-full bg-zinc-700" />
            <Skeleton className="h-2 w-full bg-zinc-700" />
            <div className="flex gap-2">
              <Skeleton className="h-12 flex-1 rounded-full bg-zinc-700" />
              <Skeleton className="h-12 w-12 rounded-full bg-zinc-700" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
