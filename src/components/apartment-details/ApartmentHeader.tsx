"use client";

import { Star, MapPin, ShieldCheck, Sparkles } from "lucide-react";

type Props = {
  title: string;
  city: string;
  rating: number;
  reviews: number;
};

export default function ApartmentHeader({
  title,
  city,
  rating,
  reviews,
}: Props) {
  return (
    <div className="space-y-2 sm:space-y-3">
      {/* BADGES */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EFE8] px-2.5 py-0.5 text-[11px] font-semibold text-[#C9956B]">
          <Sparkles size={11} /> Guest Favorite
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
          <ShieldCheck size={12} /> Verified Listing
        </span>
      </div>

      {/* TITLE */}
      <h1 className="font-serif text-xl font-bold leading-snug tracking-tight text-[#0F3040] break-words sm:text-3xl lg:text-4xl">
        {title}
      </h1>

      {/* META ROW */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-gray-600 sm:gap-x-3 sm:text-sm">
        <div className="flex items-center gap-1">
          <Star size={14} className="shrink-0 fill-[#C9956B] text-[#C9956B]" />
          <span className="font-bold text-[#0F3040]">{rating}</span>
          <span className="text-gray-400">({reviews} reviews)</span>
        </div>

        <span className="text-gray-300">•</span>

        <div className="flex min-w-0 items-center gap-1">
          <MapPin size={14} className="shrink-0 text-[#C9956B]" />
          <span className="truncate">{city}, Morocco</span>
        </div>
      </div>
    </div>
  );
}