"use client";

import { useEffect, useState } from "react";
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

  const rawImage =
    Array.isArray(car.images) && car.images.length > 0 ? car.images[0] : null;
  const fallbackImage = "/images/categories/cars/hero.jpg";

  const coverImage =
    rawImage && typeof rawImage === "string" && rawImage.trim() !== ""
      ? rawImage.trim()
      : fallbackImage;

  useEffect(() => {
    setImgError(false);
  }, [car.id, coverImage]);

  const carUrl = `/cars/${car.id}`;
  const formattedPrice = Number(car.price_per_day || 0).toLocaleString("en-US");

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-[#ECE7DE] bg-white text-center shadow-2xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#C9956B]/50 hover:shadow-md sm:rounded-2xl">
      {/* Image Container */}
      <Link
        href={carUrl}
        className="relative aspect-[3/2] w-full overflow-hidden bg-[#F2EFEA] sm:aspect-[16/10]"
      >
        <Image
          src={imgError ? fallbackImage : coverImage}
          alt={car.name || "Car"}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          unoptimized
          onError={() => setImgError(true)}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Rating Badge */}
        {car.rating ? (
          <div className="absolute top-1 right-1 flex items-center gap-0.5 rounded-full border border-white/20 bg-black/55 px-1.5 py-0.5 text-[8px] font-medium text-white backdrop-blur-md sm:top-2 sm:right-2 sm:px-2 sm:text-[10px]">
            <Star size={8} className="fill-[#F3C78F] text-[#F3C78F]" />
            <span>{Number(car.rating).toFixed(1)}</span>
            {car.reviews_count ? (
              <span className="hidden text-white/75 xs:inline">({car.reviews_count})</span>
            ) : null}
          </div>
        ) : null}

        {/* City Badge */}
        {car.cityName ? (
          <div className="absolute top-1 left-1 max-w-[55%] truncate rounded-full border border-white/20 bg-black/55 px-1.5 py-0.5 text-[7px] font-semibold tracking-wider text-[#F3C78F] uppercase backdrop-blur-md sm:top-2 sm:left-2 sm:px-2 sm:text-[9px]">
            {car.cityName}
          </div>
        ) : null}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center justify-between p-1.5 sm:p-3.5">
        <div className="w-full">
          {/* Brand/Category */}
          <span className="block truncate text-[7px] font-semibold uppercase tracking-[0.12em] text-[#C9956B] sm:text-[9px] sm:tracking-[0.16em]">
            {car.brand || car.category || "Vehicle"}
          </span>

          {/* Title */}
          <Link href={carUrl} className="block">
            <h3 className="mt-0.5 line-clamp-1 font-serif text-[10.5px] font-medium text-[#1D1A17] transition-colors duration-200 group-hover:text-[#C9956B] sm:text-sm">
              {car.name}
            </h3>
          </Link>

          {/* Specifications */}
          <div className="mt-1 flex items-center justify-center gap-1 overflow-hidden border-t border-b border-[#ECE7DE] py-1 text-[7.5px] text-[#716A63] sm:mt-2 sm:gap-2.5 sm:py-1.5 sm:text-[10px]">
            <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
              <Users size={8.5} className="shrink-0 text-[#C9956B] sm:h-2.5 sm:w-2.5" />
              <span>{car.seats || 5}</span>
            </div>

            <span className="text-[#ECE7DE]">•</span>

            <div className="flex min-w-0 items-center gap-0.5 sm:gap-1">
              <Gauge size={8.5} className="shrink-0 text-[#C9956B] sm:h-2.5 sm:w-2.5" />
              <span className="truncate capitalize">{car.transmission || "Auto"}</span>
            </div>

            <span className="text-[#ECE7DE]">•</span>

            <div className="flex min-w-0 items-center gap-0.5 sm:gap-1">
              <Fuel size={8.5} className="shrink-0 text-[#C9956B] sm:h-2.5 sm:w-2.5" />
              <span className="truncate capitalize">{car.fuel_type || "Diesel"}</span>
            </div>
          </div>
        </div>

        {/* Footer: Price & CTA */}
        <div className="mt-1.5 flex w-full flex-col items-center gap-1 sm:mt-3 sm:gap-1.5">
          <div className="flex items-baseline justify-center gap-0.5 sm:gap-1">
            <span className="text-[7.5px] text-[#716A63] sm:text-[9px]">From</span>
            <span className="font-serif text-[10.5px] font-semibold text-[#1D1A17] sm:text-sm">
              {formattedPrice} MAD
            </span>
            <span className="text-[7.5px] text-[#716A63] sm:text-[9px]">/ day</span>
          </div>

          <Link
            href={carUrl}
            className="w-full max-w-[84px] rounded-full bg-[#1D1A17] px-2 py-0.5 text-[9px] font-medium text-white shadow-xs transition-all duration-200 hover:bg-[#C9956B] active:scale-95 sm:max-w-[124px] sm:px-3 sm:py-1 sm:text-[10px]"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}