"use client";

import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";

const CarsLeafletMap = dynamic(() => import("./carsLeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[350px] w-full animate-pulse rounded-3xl border border-[#ECE7DE] bg-[#F8F6F3]" />
  ),
});

type CarsMapProps = {
  latitude?: number | null;
  longitude?: number | null;
  title?: string;
  address?: string | null;
};

function hasValidCoordinates(
  lat?: number | null,
  lng?: number | null
): lat is number {
  if (typeof lat !== "number" || typeof lng !== "number") return false;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return false;
  return true;
}

export default function CarsMap({
  latitude,
  longitude,
  title = "Point de livraison",
  address,
}: CarsMapProps) {
  const validCoords = hasValidCoordinates(latitude, longitude);

  return (
    <div className="space-y-4 py-8 border-b border-[#ECE7DE]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040]">
          Localisation & Livraison
        </h3>
        {address && (
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-600">
            <MapPin size={16} className="text-[#C9956B]" />
            {address}
          </span>
        )}
      </div>

      {validCoords ? (
        <CarsLeafletMap
          latitude={latitude!}
          longitude={longitude!}
          title={title}
          address={address}
        />
      ) : (
        <div className="flex h-[240px] w-full flex-col items-center justify-center rounded-3xl border border-dashed border-[#ECE7DE] bg-white p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5EFE8] text-[#C9956B]">
            <MapPin size={22} />
          </div>
          <p className="mt-3 text-sm font-bold text-[#0F3040]">
            Coordonnées GPS non renseignées
          </p>
          <p className="mt-1 max-w-md text-xs text-gray-500">
            La carte s&apos;affichera automatiquement dès qu&apos;une latitude et une longitude valides sont enregistrées pour ce véhicule.
          </p>
        </div>
      )}
    </div>
  );
}