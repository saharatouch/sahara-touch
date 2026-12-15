"use client";

import { MapPin, Navigation } from "lucide-react";

type TourMapProps = {
  address?: string;
  latitude?: number;
  longitude?: number;
};

export default function TourMap({
  address = "Laâyoune, الصحراء المغربية",
  latitude = 27.1500,
  longitude = -13.2000,
}: TourMapProps) {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-[#0F3040]">Lieu de rendez-vous</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-gray-600">
            <MapPin size={16} className="text-[#C9956B]" />
            {address}
          </p>
        </div>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/60 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F3040] transition hover:bg-[#F2EDE4] active:scale-95"
        >
          <Navigation size={15} className="text-[#C9956B]" />
          <span>Ouvrir dans Maps</span>
        </a>
      </div>

      {/* Placeholder for Interactive Map / Embed */}
      <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4] flex items-center justify-center">
        <iframe
          title="Tour Location Map"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(0.1) contrast(1.1)" }}
          loading="lazy"
          allowFullScreen
          src={`https://maps.google.com/maps?q=${latitude},${longitude}&hl=fr&z=12&output=embed`}
        />
      </div>
    </div>
  );
}