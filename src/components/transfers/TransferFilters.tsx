"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Calendar, MapPin, Tag, RotateCcw, ChevronDown } from "lucide-react";

const eventTypes = [
  { label: "All Event Types", value: "" },
  { label: "Music & Arts", value: "music" },
  { label: "Sports & Rally", value: "sports" },
  { label: "Cultural Festival", value: "cultural" },
  { label: "Private Gala", value: "gala" },
];

const locations = [
  { label: "All Cities", value: "" },
  { label: "Dakhla", value: "Dakhla" },
  { label: "Laayoune", value: "Laayoune" },
  { label: "Guelmim", value: "Guelmim" },
];

export default function EventFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`/events?${params.toString()}`);
  };

  const handleReset = () => router.push("/events");

  const hasActiveFilters = Boolean(searchParams.get("type") || searchParams.get("location"));

  return (
    <div className="mb-8 rounded-2xl border border-[#ECE7DE] bg-white p-3 shadow-xs">
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-0.5">
        <div className="relative flex shrink-0 items-center">
          <Tag size={13} className="pointer-events-none absolute left-3 z-10 text-[#C9956B]" />
          <select
            value={searchParams.get("type") || ""}
            onChange={(e) => handleFilterChange("type", e.target.value)}
            className="h-9 cursor-pointer appearance-none rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-8 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B]"
          >
            {eventTypes.map((opt) => (
              <option key={opt.label} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-3 text-[#716A63]" />
        </div>

        <div className="relative flex shrink-0 items-center">
          <MapPin size={13} className="pointer-events-none absolute left-3 z-10 text-[#C9956B]" />
          <select
            value={searchParams.get("location") || ""}
            onChange={(e) => handleFilterChange("location", e.target.value)}
            className="h-9 cursor-pointer appearance-none rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-8 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B]"
          >
            {locations.map((opt) => (
              <option key={opt.label} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-3 text-[#716A63]" />
        </div>

        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className="ml-auto flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#C9956B] px-4 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#B8865E] active:scale-95"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
}