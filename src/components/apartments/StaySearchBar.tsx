"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

import DestinationInput from "@/components/search/DestinationInput";
import ServiceSelector, {
  DEFAULT_SEARCH_SERVICE,
} from "@/components/search/ServiceSelector";

import { buildSearchUrl, type SearchService } from "@/lib/search";
import { cn } from "@/lib/utils";

type SearchBarProps = {
  defaultDestination?: string;
  defaultService?: SearchService;
  className?: string;
};

export default function SearchBar({
  defaultDestination = "",
  defaultService = DEFAULT_SEARCH_SERVICE,
  className,
}: SearchBarProps) {
  const router = useRouter();

  const [destination, setDestination] = useState(defaultDestination);
  const [service, setService] = useState<SearchService>(defaultService);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push(buildSearchUrl(destination, service));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        `
        mx-auto
        grid
        w-full
        max-w-[620px]
        grid-cols-[1.5fr_1fr_42px]
        items-center
        gap-1.5
        rounded-full
        border
        border-[#ECE7DE]
        bg-white/95
        p-1.5
        shadow-sm
        backdrop-blur-md
        transition-all
        duration-300
        hover:border-[#C9956B]/40
        hover:shadow-md
        `,
        className
      )}
    >
      {/* Destination */}
      <div className="min-w-0 px-2">
        <DestinationInput
          value={destination}
          onChange={setDestination}
        />
      </div>

      {/* Divider */}
      <div className="relative">
        <div className="absolute -left-1 top-1/2 h-5 w-px -translate-y-1/2 bg-[#ECE7DE]" />
        <ServiceSelector
          value={service}
          onChange={setService}
        />
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-full
          bg-[#C9956B]
          text-white
          shadow-xs
          transition-all
          duration-300
          hover:scale-105
          hover:bg-[#B8865E]
          active:scale-95
        "
      >
        <Search size={16} />
      </button>
    </form>
  );
}