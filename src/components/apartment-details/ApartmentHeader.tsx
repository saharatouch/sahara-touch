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
    <div className="space-y-3">
      {/* BADGES */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EFE8] px-3 py-1 text-xs font-semibold text-[#C9956B]">
          <Sparkles size={12} /> Guest Favorite
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <ShieldCheck size={13} /> Verified Listing
        </span>
      </div>

      {/* TITLE */}
      <h1 className="font-serif text-3xl font-bold tracking-tight text-[#0F3040] sm:text-4xl lg:text-5xl">
        {title}
      </h1>

      {/* META ROW */}
      <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-600 font-medium">
        <div className="flex items-center gap-1.5">
          <Star size={16} className="fill-[#C9956B] text-[#C9956B]" />
          <span className="font-bold text-[#0F3040]">{rating}</span>
          <span className="text-gray-400">({reviews} reviews)</span>
        </div>

        <span className="text-gray-300">•</span>

        <div className="flex items-center gap-1.5">
          <MapPin size={16} className="text-[#C9956B]" />
          <span>{city}, Morocco</span>
        </div>
      </div>
    </div>
  );
}