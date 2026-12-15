"use client";

import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";

type ApartmentMapProps = {
  city: string;
  latitude?: number | null;
  longitude?: number | null;
};

const ApartmentLeafletMap = dynamic(() => import("./ApartmentLeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[380px] w-full flex-col items-center justify-center rounded-3xl border border-[#ECE7DE] bg-white">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C9956B] border-t-transparent" />
      <span className="mt-3 text-xs font-semibold text-gray-400">
        Loading location map...
      </span>
    </div>
  ),
});

export default function ApartmentMap({
  city,
  latitude,
  longitude,
}: ApartmentMapProps) {
  if (
    latitude === null ||
    latitude === undefined ||
    longitude === null ||
    longitude === undefined
  ) {
    return null;
  }

  return (
    <section className="mt-16 sm:mt-20">
      <div className="mb-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040]">
          Location & Neighborhood
        </h2>
        {city && (
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-500">
            <MapPin size={15} className="text-[#C9956B]" /> {city}, Morocco
          </p>
        )}
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#ECE7DE] bg-white shadow-sm">
        <ApartmentLeafletMap
          latitude={latitude}
          longitude={longitude}
          city={city}
        />
      </div>
    </section>
  );
}