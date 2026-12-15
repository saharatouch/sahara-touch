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

  // استخراج رابط الصورة الأول والتأكد من صحته
  const rawImage = car.images && car.images.length > 0 ? car.images[0] : null;

  const fallbackImage = "/images/categories/cars/hero.jpg";

  const coverImage =
    rawImage && typeof rawImage === "string" && rawImage.trim() !== ""
      ? rawImage
      : fallbackImage;

  const carUrl = `/cars/${car.id}`;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#ECE7DE] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#C9956B]/40">
      
      {/* Image Container with Link */}
      <Link href={carUrl} className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2EFEA]">
        <Image
          src={imgError ? fallbackImage : coverImage}
          alt={car.name || "Car"}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          unoptimized // يضمن تحميل صور Supabase الخارجية مباشرة دون منع من Next.js Optimization
          onError={() => setImgError(true)}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Rating Badge */}
        {car.rating ? (
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            <Star size={11} className="text-[#F3C78F] fill-[#F3C78F]" />
            <span>{car.rating.toFixed(1)}</span>
            {car.reviews_count ? (
              <span className="text-white/60">({car.reviews_count})</span>
            ) : null}
          </div>
        ) : null}

        {/* City Badge */}
        {car.cityName && (
          <div className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#F3C78F] backdrop-blur-md">
            {car.cityName}
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          {/* Brand/Category */}
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9956B]">
            {car.brand || car.category || "Vehicle"}
          </span>

          {/* Title with Link */}
          <Link href={carUrl} className="block">
            <h3 className="mt-1 font-serif text-base font-medium text-[#1D1A17] line-clamp-1 group-hover:text-[#C9956B] transition-colors">
              {car.name}
            </h3>
          </Link>

          {/* Specifications */}
          <div className="mt-3.5 flex items-center justify-between border-t border-b border-[#ECE7DE] py-2.5 text-xs font-light text-[#716A63]">
            <div className="flex items-center gap-1">
              <Users size={13} className="text-[#C9956B]" />
              <span>{car.seats || 5} Seats</span>
            </div>

            <div className="flex items-center gap-1">
              <Gauge size={13} className="text-[#C9956B]" />
              <span className="capitalize">{car.transmission || "Auto"}</span>
            </div>

            <div className="flex items-center gap-1">
              <Fuel size={13} className="text-[#C9956B]" />
              <span className="capitalize">{car.fuel_type || "Diesel"}</span>
            </div>
          </div>
        </div>

        {/* Footer: Price & CTA */}
        <div className="mt-4 flex items-center justify-between pt-1">
          <div>
            <span className="text-[11px] text-[#716A63]">From</span>
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-lg font-semibold text-[#1D1A17]">
                {car.price_per_day} MAD
              </span>
              <span className="text-[11px] text-[#716A63]">/ day</span>
            </div>
          </div>

          <Link
            href={carUrl}
            className="rounded-full bg-[#1D1A17] px-4 py-2 text-xs font-medium text-white shadow-xs transition-all hover:bg-[#C9956B] active:scale-95"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}