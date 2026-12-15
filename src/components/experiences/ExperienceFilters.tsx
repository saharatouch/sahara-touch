"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Compass, MapPin, Clock, RotateCcw, ChevronDown } from "lucide-react";

const categoryOptions = [
  { label: "All Categories", value: "" },
  { label: "Desert & Dunes", value: "desert" },
  { label: "Water Sports", value: "water" },
  { label: "Cultural & Food", value: "cultural" },
  { label: "Wellness & Stargazing", value: "wellness" },
];

const locationOptions = [
  { label: "All Locations", value: "" },
  { label: "Laayoune", value: "Laayoune" },
  { label: "Dakhla", value: "Dakhla" },
  { label: "Tarfaya", value: "Tarfaya" },
];

const durationOptions = [
  { label: "Duration: Any", value: "" },
  { label: "Half Day (< 4h)", value: "half-day" },
  { label: "Full Day", value: "full-day" },
  { label: "Overnight", value: "overnight" },
];

export default function ExperienceFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    router.push(`/experiences?${params.toString()}`);
  };

  const handleReset = () => router.push("/experiences");

  const hasActiveFilters = Boolean(
    searchParams.get("category") || searchParams.get("location") || searchParams.get("duration")
  );

  return (
    <div className="mb-8 rounded-2xl border border-[#ECE7DE] bg-white p-3 shadow-xs">
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-0.5">
        {/* Category */}
        <div className="relative flex shrink-0 items-center">
          <Compass size={13} className="pointer-events-none absolute left-3 z-10 text-[#C9956B]" />
          <select
            value={searchParams.get("category") || ""}
            onChange={(e) => handleFilterChange("category", e.target.value)}
            className="h-9 cursor-pointer appearance-none rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-8 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B]"
          >
            {categoryOptions.map((opt) => (
              <option key={opt.label} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-3 text-[#716A63]" />
        </div>

        {/* Location */}
        <div className="relative flex shrink-0 items-center">
          <MapPin size={13} className="pointer-events-none absolute left-3 z-10 text-[#C9956B]" />
          <select
            value={searchParams.get("location") || ""}
            onChange={(e) => handleFilterChange("location", e.target.value)}
            className="h-9 cursor-pointer appearance-none rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-8 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B]"
          >
            {locationOptions.map((opt) => (
              <option key={opt.label} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-3 text-[#716A63]" />
        </div>

        {/* Duration */}
        <div className="relative flex shrink-0 items-center">
          <Clock size={13} className="pointer-events-none absolute left-3 z-10 text-[#C9956B]" />
          <select
            value={searchParams.get("duration") || ""}
            onChange={(e) => handleFilterChange("duration", e.target.value)}
            className="h-9 cursor-pointer appearance-none rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-8 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B]"
          >
            {durationOptions.map((opt) => (
              <option key={opt.label} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-3 text-[#716A63]" />
        </div>

        {/* Reset */}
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