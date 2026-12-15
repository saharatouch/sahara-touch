"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Star, Flame } from "lucide-react";

export type ExperienceType = {
  id: string | number;
  title: string;
  category?: string;
  images: string[];
  duration?: string;
  location?: string;
  price: number;
  rating?: number;
  reviews_count?: number;
  badge?: string;
};

export default function ExperienceCard({ item }: { item: ExperienceType }) {
  const coverImage =
    item.images && item.images.length > 0
      ? item.images[0]
      : "/images/categories/experiences/hero.jpg";

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#ECE7DE] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#C9956B]/40">
      
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EFEA]">
        <Image
          src={coverImage}
          alt={item.title || "Experience"}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badge (Featured / Popular) */}
        {item.badge && (
          <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full border border-white/20 bg-[#C9956B] px-3 py-1 text-[10px] font-semibold tracking-wider text-white backdrop-blur-md shadow-xs">
            <Flame size={11} />
            <span>{item.badge}</span>
          </div>
        )}

        {/* Rating Badge */}
        {item.rating && (
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            <Star size={11} className="text-[#F3C78F] fill-[#F3C78F]" />
            <span>{item.rating.toFixed(1)}</span>
            {item.reviews_count ? (
              <span className="text-white/60">({item.reviews_count})</span>
            ) : null}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          {/* Category */}
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9956B]">
            {item.category || "Desert Activity"}
          </span>

          {/* Title */}
          <h3 className="mt-1 font-serif text-base font-medium text-[#1D1A17] line-clamp-1 group-hover:text-[#C9956B] transition-colors">
            {item.title}
          </h3>

          {/* Meta Details */}
          <div className="mt-3.5 flex items-center justify-between border-t border-b border-[#ECE7DE] py-2.5 text-xs font-light text-[#716A63]">
            <div className="flex items-center gap-1">
              <Clock size={13} className="text-[#C9956B]" />
              <span>{item.duration || "Half Day"}</span>
            </div>

            <div className="flex items-center gap-1">
              <MapPin size={13} className="text-[#C9956B]" />
              <span>{item.location || "Laayoune Dunes"}</span>
            </div>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="mt-4 flex items-center justify-between pt-1">
          <div>
            <span className="text-[11px] text-[#716A63]">From</span>
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-lg font-semibold text-[#1D1A17]">
                {item.price} MAD
              </span>
              <span className="text-[11px] text-[#716A63]">/ person</span>
            </div>
          </div>

          <Link
            href={`/experiences/${item.id}`}
            className="rounded-full bg-[#1D1A17] px-4 py-2 text-xs font-medium text-white shadow-xs transition-all hover:bg-[#C9956B] active:scale-95"
          >
            Explore
          </Link>
        </div>
      </div>
    </div>
  );
}