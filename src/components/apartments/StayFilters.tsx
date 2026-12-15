"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Home, MapPin, Star, BedDouble, RotateCcw } from "lucide-react";

const propertyTypes = ["All Types", "Apartment", "Villa", "Hotel", "Camp"];
const cities = [
  "All Cities",
  "Laayoune",
  "Dakhla",
  "Es-Smara",
  "Boujdour",
  "Tan-Tan",
  "Tarfaya",
  "Guelmim",
];

export default function StayFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCity = searchParams.get("city") || "All Cities";
  const currentRating = searchParams.get("rating") || "Any";
  const currentBeds = searchParams.get("beds") || "Any";

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "All Cities" || value === "Any" || !value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const resetFilters = () => {
    router.push(pathname);
  };

  return (
    <div className="mb-6 rounded-2xl border border-[#ECE7DE] bg-white p-3 shadow-2xs">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {/* Property Type */}
        <div className="relative shrink-0">
          <Home
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9956B] pointer-events-none"
          />
          <select
            defaultValue="All Types"
            onChange={(e) => updateParam("type", e.target.value)}
            className="h-8.5 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-6 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B] cursor-pointer"
          >
            {propertyTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* City */}
        <div className="relative shrink-0">
          <MapPin
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9956B] pointer-events-none"
          />
          <select
            value={currentCity}
            onChange={(e) => updateParam("city", e.target.value)}
            className="h-8.5 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-6 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B] cursor-pointer"
          >
            {cities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Rating */}
        <div className="relative shrink-0">
          <Star
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9956B] pointer-events-none"
          />
          <select
            value={currentRating}
            onChange={(e) => updateParam("rating", e.target.value)}
            className="h-8.5 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-6 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B] cursor-pointer"
          >
            <option value="Any">Rating: Any</option>
            <option value="5">5★ Only</option>
            <option value="4">4★+</option>
            <option value="3">3★+</option>
          </select>
        </div>

        {/* Bedrooms */}
        <div className="relative shrink-0">
          <BedDouble
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9956B] pointer-events-none"
          />
          <select
            value={currentBeds}
            onChange={(e) => updateParam("beds", e.target.value)}
            className="h-8.5 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-6 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B] cursor-pointer"
          >
            <option value="Any">Beds: Any</option>
            <option value="1">1+ Bed</option>
            <option value="2">2+ Beds</option>
            <option value="3">3+ Beds</option>
            <option value="4">4+ Beds</option>
          </select>
        </div>

        {/* Reset Button */}
        <button
          onClick={resetFilters}
          className="h-8.5 shrink-0 ml-auto flex items-center gap-1.5 rounded-full bg-[#C9956B] px-4 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#B8865E] active:scale-95 cursor-pointer"
        >
          <RotateCcw size={12} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}