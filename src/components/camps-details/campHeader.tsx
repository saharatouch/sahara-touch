"use client";

import { MapPin, Star, Share2, Heart, Tent } from "lucide-react";
import { useState } from "react";

type CampHeaderProps = {
  title: string;
  location: string;
  rating?: number;
  reviewsCount?: number;
  category?: string;
};

export default function CampHeader({
  title,
  location,
  rating = 4.9,
  reviewsCount = 28,
  category = "Bivouac & Glamping",
}: CampHeaderProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      {/* Badges & Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-[#C9956B]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C9956B]">
            <Tent size={14} />
            {category}
          </span>
          <span className="rounded-full bg-[#0F3040]/5 px-3 py-1 text-xs font-semibold text-[#0F3040]">
            ⛺ Nuit sous les étoiles
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ECE7DE] bg-white text-[#0F3040] shadow-sm transition hover:bg-[#F2EDE4] active:scale-95"
            aria-label="Partager"
          >
            <Share2 size={18} />
          </button>
          <button
            type="button"
            onClick={() => setIsFavorite(!isFavorite)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border border-[#ECE7DE] bg-white shadow-sm transition active:scale-95 ${
              isFavorite ? "text-red-500" : "text-[#0F3040] hover:bg-[#F2EDE4]"
            }`}
            aria-label="Ajouter aux favoris"
          >
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      {/* Main Title */}
      <h1 className="text-2xl font-extrabold text-[#0F3040] sm:text-3xl lg:text-4xl">
        {title}
      </h1>

      {/* Location & Rating */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-1.5 font-medium">
          <MapPin size={18} className="text-[#C9956B]" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-1 font-semibold text-[#0F3040]">
          <Star size={17} className="fill-[#C9956B] text-[#C9956B]" />
          <span>{rating}</span>
          <span className="text-gray-400 font-normal">({reviewsCount} avis)</span>
        </div>
      </div>
    </div>
  );
}