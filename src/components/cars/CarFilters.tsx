"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Car, MapPin, Gauge, Fuel, RotateCcw } from "lucide-react";

const carTypes = [
  { label: "All Vehicles", value: "" },
  { label: "4x4 / SUV", value: "4x4" },
  { label: "Luxury Sedan", value: "Sedan" },
  { label: "Compact", value: "Compact" },
];

const cities = [
  { label: "All Cities", value: "" },
  { label: "Laayoune", value: "Laayoune" },
  { label: "Dakhla", value: "Dakhla" },
  { label: "Guelmim", value: "Guelmim" },
  { label: "Tan-Tan", value: "Tan-Tan" },
];

const transmissionOptions = [
  { label: "Transmission: Any", value: "" },
  { label: "Automatic", value: "automatic" },
  { label: "Manual", value: "manual" },
];

const fuelOptions = [
  { label: "Fuel: Any", value: "" },
  { label: "Diesel", value: "diesel" },
  { label: "Petrol", value: "petrol" },
  { label: "Hybrid", value: "hybrid" },
];

export default function CarFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/cars?${params.toString()}`);
  };

  const handleReset = () => {
    router.push("/cars");
  };

  return (
    <div className="mb-8 rounded-2xl border border-[#ECE7DE] bg-white p-3 shadow-xs">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {/* Vehicle Type */}
        <div className="relative shrink-0">
          <Car
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9956B] pointer-events-none"
          />
          <select 
            value={searchParams.get("type") || ""}
            onChange={(e) => handleFilterChange("type", e.target.value)}
            className="h-9 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-6 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B] cursor-pointer"
          >
            {carTypes.map((item) => (
              <option key={item.label} value={item.value}>{item.label}</option>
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
            value={searchParams.get("location") || ""}
            onChange={(e) => handleFilterChange("location", e.target.value)}
            className="h-9 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-6 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B] cursor-pointer"
          >
            {cities.map((item) => (
              <option key={item.label} value={item.value}>{item.label}</option>
            ))}
          </select>
        </div>

        {/* Transmission */}
        <div className="relative shrink-0">
          <Gauge
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9956B] pointer-events-none"
          />
          <select 
            value={searchParams.get("transmission") || ""}
            onChange={(e) => handleFilterChange("transmission", e.target.value)}
            className="h-9 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-6 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B] cursor-pointer"
          >
            {transmissionOptions.map((item) => (
              <option key={item.label} value={item.value}>{item.label}</option>
            ))}
          </select>
        </div>

        {/* Fuel */}
        <div className="relative shrink-0">
          <Fuel
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9956B] pointer-events-none"
          />
          <select 
            value={searchParams.get("fuel") || ""}
            onChange={(e) => handleFilterChange("fuel", e.target.value)}
            className="h-9 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] pl-8 pr-6 text-xs font-medium text-[#1D1A17] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B] cursor-pointer"
          >
            {fuelOptions.map((item) => (
              <option key={item.label} value={item.value}>{item.label}</option>
            ))}
          </select>
        </div>

        {/* Reset Button */}
        <button 
          onClick={handleReset}
          className="h-9 shrink-0 ml-auto flex items-center gap-1.5 rounded-full bg-[#C9956B] px-4 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#B8865E] active:scale-95 cursor-pointer"
        >
          <RotateCcw size={12} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}