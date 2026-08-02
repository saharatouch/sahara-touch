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

  const [destination, setDestination] =
    useState(defaultDestination);

  const [service, setService] =
    useState<SearchService>(defaultService);


  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    router.push(
      buildSearchUrl(destination, service)
    );
  }


  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        `
        mx-auto
        grid
        w-full
        max-w-[860px]
        grid-cols-[1.6fr_1fr_64px]
        items-center
        gap-2
        rounded-[24px]
        border
        border-[#ECE7DE]
        bg-white/90
        p-2
        shadow-[0_15px_50px_rgba(0,0,0,.12)]
        backdrop-blur-md
        transition-all
        duration-300
        hover:shadow-[0_20px_60px_rgba(0,0,0,.18)]
        `,
        className
      )}
    >

      {/* Destination */}
      <div className="min-w-0">
        <DestinationInput
          value={destination}
          onChange={setDestination}
        />
      </div>


      {/* Divider */}
      <div className="relative">
        <div className="
          absolute
          -left-1
          top-1/2
          h-8
          w-px
          -translate-y-1/2
          bg-[#ECE7DE]
        " />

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
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          bg-[#C9956B]
          text-white
          shadow-md
          transition-all
          duration-300
          hover:scale-105
          hover:bg-[#B8865E]
          active:scale-95
        "
      >
        <Search size={21} />
      </button>

    </form>
  );
}