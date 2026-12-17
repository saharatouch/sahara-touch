"use client";

import { useState } from "react";
import { Star, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import FavoriteButton from "@/components/ui/FavoriteButton";

type Props = {
  listingId: string;
  title: string;
  city: string;
  rating: number;
  reviews: number;
};

export default function ApartmentHeader({
  listingId,
  title,
  city,
  rating,
  reviews,
}: Props) {
  const [activeBadge, setActiveBadge] = useState<"favorite" | "verified" | null>(
    null
  );
  const [ratingPulse, setRatingPulse] = useState(false);

  const toggleBadge = (badge: "favorite" | "verified") => {
    setActiveBadge((prev) => (prev === badge ? null : badge));
  };

  return (
    <header className="w-full rounded-2xl border border-[#ECE7DE] bg-[#F7F3EC]/85 p-3.5 shadow-2xs transition-colors sm:p-5">
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        {/* LEFT CONTENT: BADGES + TITLE + META */}
        <div className="min-w-0 flex-1 space-y-2 sm:space-y-2.5">
          {/* INTERACTIVE BADGES */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleBadge("favorite")}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide transition-all active:scale-95 sm:text-[11px] ${
                activeBadge === "favorite"
                  ? "border-[#C9956B] bg-[#C9956B] text-white shadow-2xs"
                  : "border-[#C9956B]/25 bg-[#F5EFE8] text-[#C9956B] hover:border-[#C9956B]/50"
              }`}
            >
              <Sparkles size={11} className="shrink-0" />
              Guest Favorite
            </button>

            <button
              type="button"
              onClick={() => toggleBadge("verified")}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide transition-all active:scale-95 sm:text-[11px] ${
                activeBadge === "verified"
                  ? "border-emerald-700 bg-emerald-700 text-white shadow-2xs"
                  : "border-emerald-200/80 bg-emerald-50 text-emerald-700 hover:border-emerald-300"
              }`}
            >
              <ShieldCheck size={11} className="shrink-0" />
              Verified
            </button>
          </div>

          {/* TITLE */}
          <h1 className="break-words font-serif text-lg font-bold leading-[1.2] tracking-tight text-[#0F3040] sm:text-2xl lg:text-[2rem]">
            {title}
          </h1>

          {/* INTERACTIVE META ROW */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-gray-600">
            <button
              type="button"
              onClick={() => setRatingPulse((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 ring-1 transition-all active:scale-95 ${
                ratingPulse
                  ? "ring-[#C9956B] bg-[#FAF6F1]"
                  : "ring-[#ECE7DE] hover:ring-[#C9956B]/60"
              }`}
            >
              <Star
                size={12}
                className={`shrink-0 fill-[#C9956B] text-[#C9956B] transition-transform ${
                  ratingPulse ? "scale-125" : ""
                }`}
              />
              <span className="font-bold text-[#0F3040]">{rating}</span>
              <span className="text-gray-400">({reviews})</span>
            </button>

            <div className="inline-flex min-w-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 ring-1 ring-[#ECE7DE]">
              <MapPin size={12} className="shrink-0 text-[#C9956B]" />
              <span className="truncate font-medium text-[#0F3040]">
                {city}, Morocco
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT ACTION: VISIBLE FAVORITE BUTTON */}
        <div className="mt-0.5 shrink-0">
          <FavoriteButton listingId={listingId} />
        </div>
      </div>

      {/* SUBTLE DIVIDER BELOW HEADER */}
      <div className="mt-3.5 border-t border-[#E6DFD3]/80 sm:mt-4" />
    </header>
  );
}