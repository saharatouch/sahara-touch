"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles } from "lucide-react";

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
  const [isFocused, setIsFocused] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push(buildSearchUrl(destination, service));
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      className={cn(
        `
        group
        relative
        mx-auto
        grid
        w-full
        max-w-[760px]
        grid-cols-[1.4fr_1.1fr_auto]
        items-center
        gap-2
        rounded-full
        border
        border-white/40
        bg-white/80
        p-2
        pl-5
        shadow-[0_16px_40px_-12px_rgba(29,26,23,0.12)]
        backdrop-blur-xl
        transition-all
        duration-500
        hover:border-[#C9956B]/40
        hover:bg-white/95
        hover:shadow-[0_20px_50px_-12px_rgba(201,149,107,0.22)]
        `,
        isFocused && "border-[#C9956B] bg-white ring-4 ring-[#C9956B]/15 shadow-[0_20px_50px_-10px_rgba(201,149,107,0.3)] scale-[1.01]",
        className
      )}
    >
      {/* Background Subtle Gradient Overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-[#C9956B]/5 via-transparent to-[#C9956B]/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Destination Field */}
      <div className="relative z-10 min-w-0 transition-transform duration-300 focus-within:scale-[1.01]">
        <DestinationInput
          value={destination}
          onChange={setDestination}
        />
      </div>

      {/* Vertical Luxury Divider & Service Selector */}
      <div className="relative z-10 flex items-center">
        <div className="
          absolute
          -left-1
          top-1/2
          h-7
          w-px
          -translate-y-1/2
          bg-gradient-to-b from-transparent via-[#ECE7DE] to-transparent
          transition-opacity
          duration-300
        " />

        <div className="w-full">
          <ServiceSelector
            value={service}
            onChange={setService}
          />
        </div>
      </div>

      {/* Interactive Compact Luxury Button */}
      <button
        type="submit"
        className="
          group/btn
          relative
          z-10
          flex
          h-12
          w-12
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-[#1D1A17]
          text-[#F3C78F]
          shadow-md
          transition-all
          duration-300
          hover:bg-[#C9956B]
          hover:text-white
          hover:shadow-lg
          hover:shadow-[#C9956B]/30
          hover:scale-105
          active:scale-95
          overflow-hidden
        "
      >
        {/* Subtle Button Shine */}
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
        
        <Search size={19} className="transition-transform duration-300 group-hover/btn:scale-110" />
      </button>
    </form>
  );
}