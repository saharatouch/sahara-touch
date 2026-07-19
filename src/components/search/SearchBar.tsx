"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"

import DestinationInput from "@/components/search/DestinationInput"
import ServiceSelector, {
  DEFAULT_SEARCH_SERVICE,
} from "@/components/search/ServiceSelector"
import { Button } from "@/components/ui/button"
import { buildSearchUrl, type SearchService } from "@/lib/search"
import { cn } from "@/lib/utils"

type SearchBarProps = {
  defaultDestination?: string
  defaultService?: SearchService
  className?: string
}

export default function SearchBar({
  defaultDestination = "",
  defaultService = DEFAULT_SEARCH_SERVICE,
  className,
}: SearchBarProps) {
  const router = useRouter()
  const [destination, setDestination] = useState(defaultDestination)
  const [service, setService] = useState<SearchService>(defaultService)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    router.push(buildSearchUrl(destination, service))
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex w-full flex-col gap-3 rounded-2xl border border-border/60 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:gap-2 sm:p-2",
        className
      )}
    >
      <DestinationInput value={destination} onChange={setDestination} />
      <ServiceSelector value={service} onChange={setService} />
      <Button type="submit" size="lg" className="h-11 w-full shrink-0 sm:w-auto">
        <Search className="size-4" />
        Search
      </Button>
    </form>
  )
}
