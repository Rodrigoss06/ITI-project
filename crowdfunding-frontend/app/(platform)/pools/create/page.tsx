"use client"

import { CreatePoolForm } from "@/components/pools/create-pool-form"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CreatePoolPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Button asChild variant="ghost" className="mb-6">
        <Link href="/pools">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Pools
        </Link>
      </Button>

      <div className="mx-auto max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Create Investment Pool</h1>
          <p className="mt-2 text-muted-foreground">Start a collaborative investment group</p>
        </div>

        <Card className="p-8">
          <CreatePoolForm />
        </Card>

        <Card className="border-primary/20 bg-primary/5 p-6">
          <h3 className="mb-3 font-semibold">About Investment Pools</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Pool funds with other investors to access larger opportunities</li>
            <li>• Set minimum contributions and member limits</li>
            <li>• Collectively decide on which projects to invest in</li>
            <li>• Share returns proportionally based on contributions</li>
            <li>• Build a community of like-minded investors</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
