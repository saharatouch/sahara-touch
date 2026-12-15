"use client";

import { MapPin, Star, Share2, Heart, PlaneTakeoff } from "lucide-react";
import { useState } from "react";

type TransferHeaderProps = {
  title: string;
  route: string;
  rating?: number;
  reviewsCount?: number;
};

export default function TransferHeader({
  title = "Transfert Aéroport Laâyoune ↔ Centre Ville / Hôtels",
  route = "Aéroport Hassan I (EUN) → Laâyoune / Plage El Marsa",
  rating = 5.0,
  reviewsCount = 34,
}: TransferHeaderProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 rounded-full bg-[#C9956B]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C9956B]">
          <PlaneTakeoff size={14} />
          Navette Aéroport Private
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ECE7DE] bg-white text-[#0F3040] shadow-sm transition hover:bg-[#F2EDE4]"
          >
            <Share2 size={18} />
          </button>
          <button
            type="button"
            onClick={() => setIsFavorite(!isFavorite)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border border-[#ECE7DE] bg-white shadow-sm transition ${
              isFavorite ? "text-red-500" : "text-[#0F3040] hover:bg-[#F2EDE4]"
            }`}
          >
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      <h1 className="text-2xl font-extrabold text-[#0F3040] sm:text-3xl lg:text-4xl">
        {title}
      </h1>

      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-1.5 font-medium">
          <MapPin size={18} className="text-[#C9956B]" />
          <span>{route}</span>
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