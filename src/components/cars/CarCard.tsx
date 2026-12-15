"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Gauge, Fuel, Star } from "lucide-react";

export type CarType = {
  id: string | number;
  name: string;
  category?: string;
  images: string[];
  seats?: number;
  transmission?: string;
  fuel_type?: string;
  price_per_day: number;
  rating?: number;
  reviews_count?: number;
  brand?: string;
  model?: string;
  cityName?: string;
};

export default function CarCard({ car }: { car: CarType }) {
  const [imgError, setImgError] = useState(false);

  const rawImage = car.images && car.images.length > 0 ? car.images[0] : null;
  const fallbackImage = "/images/categories/cars/hero.jpg";

  const coverImage =
    rawImage && typeof rawImage === "string" && rawImage.trim() !== ""
      ? rawImage
      : fallbackImage;

  const carUrl = `/cars/${car.id}`;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-[#ECE7DE] bg-white text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9956B]/40 hover:shadow-md sm:rounded-2xl">
      {/* Image Container */}
      <Link
        href={carUrl}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2EFEA]"
      >
        <Image
          src={imgError ? fallbackImage : coverImage}
          alt={car.name || "Car"}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          unoptimized
          onError={() => setImgError(true)}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Rating Badge */}
        {car.rating ? (
          <div className="absolute top-1.5 right-1.5 flex items-center gap-0.5 rounded-full border border-white/20 bg-black/40 px-1.5 py-0.5 text-[9px] font-medium text-white backdrop-blur-md sm:top-2 sm:right-2 sm:px-2 sm:text-[10px]">
            <Star size={9} className="fill-[#F3C78F] text-[#F3C78F]" />
            <span>{car.rating.toFixed(1)}</span>
            {car.reviews_count ? (
              <span className="text-white/60">({car.reviews_count})</span>
            ) : null}
          </div>
        ) : null}

        {/* City Badge */}
        {car.cityName && (
          <div className="absolute top-1.5 left-1.5 rounded-full border border-white/20 bg-black/40 px-1.5 py-0.5 text-[8px] font-semibold tracking-wider text-[#F3C78F] backdrop-blur-md sm:top-2 sm:left-2 sm:px-2 sm:text-[9px]">
            {car.cityName}
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center justify-between p-2 sm:p-3">
        <div className="w-full">
          {/* Brand/Category */}
          <span className="block text-[8px] font-semibold uppercase tracking-[0.16em] text-[#C9956B] sm:text-[9px]">
            {car.brand || car.category || "Vehicle"}
          </span>

          {/* Title */}
          <Link href={carUrl} className="block">
            <h3 className="mt-0.5 line-clamp-1 font-serif text-xs font-medium text-[#1D1A17] transition-colors group-hover:text-[#C9956B] sm:text-sm">
              {car.name}
            </h3>
          </Link>

          {/* Specifications */}
          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-b border-[#ECE7DE] py-1.5 text-[9px] text-[#716A63] sm:mt-2 sm:gap-x-2.5 sm:text-[10px]">
            <div className="flex items-center gap-0.5">
              <Users size={10} className="shrink-0 text-[#C9956B]" />
              <span>{car.seats || 5} Seats</span>
            </div>

            <div className="flex items-center gap-0.5">
              <Gauge size={10} className="shrink-0 text-[#C9956B]" />
              <span className="capitalize">{car.transmission || "Auto"}</span>
            </div>

            <div className="flex items-center gap-0.5">
              <Fuel size={10} className="shrink-0 text-[#C9956B]" />
              <span className="capitalize">{car.fuel_type || "Diesel"}</span>
            </div>
          </div>
        </div>

        {/* Footer: Price & CTA */}
        <div className="mt-2 flex w-full flex-col items-center gap-1.5 sm:mt-2.5">
          <div className="flex flex-col items-center">
            <span className="text-[9px] leading-none text-[#716A63]">From</span>
            <div className="mt-0.5 flex items-baseline justify-center gap-0.5">
              <span className="font-serif text-xs font-semibold text-[#1D1A17] sm:text-sm">
                {car.price_per_day} MAD
              </span>
              <span className="text-[9px] text-[#716A63]">/ day</span>
            </div>
          </div>

          <Link
            href={carUrl}
            className="w-full max-w-[105px] rounded-full bg-[#1D1A17] px-2.5 py-1 text-[10px] font-medium text-white shadow-xs transition-all hover:bg-[#C9956B] active:scale-95 sm:max-w-[120px] sm:px-3"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}