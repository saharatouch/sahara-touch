"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Star, Flame } from "lucide-react";

export type Experience = {
  id: string | number;
  title: string;
  category?: string;
  image: string;
  duration: string;
  location: string;
  price: number;
  rating?: number;
  badge?: string;
};

export default function ExperienceGrid({ items }: { items: Experience[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#ECE7DE] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C9956B]/40 hover:shadow-xl"
        >
          {/* Cover */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EFEA]">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {item.badge && (
              <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full border border-white/20 bg-[#C9956B] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md shadow-xs">
                <Flame size={11} />
                <span>{item.badge}</span>
              </div>
            )}
            {item.rating && (
              <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <Star size={11} className="fill-[#F3C78F] text-[#F3C78F]" />
                <span>{item.rating.toFixed(1)}</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9956B]">
                {item.category || "Experience"}
              </span>
              <h3 className="mt-1 line-clamp-1 font-serif text-base font-medium text-[#1D1A17] transition-colors group-hover:text-[#C9956B]">
                {item.title}
              </h3>

              <div className="mt-3.5 flex items-center justify-between border-y border-[#ECE7DE] py-2.5 text-xs font-light text-[#716A63]">
                <div className="flex items-center gap-1">
                  <Clock size={13} className="text-[#C9956B]" />
                  <span>{item.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={13} className="text-[#C9956B]" />
                  <span>{item.location}</span>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="mt-4 flex items-center justify-between pt-1">
              <div>
                <span className="text-[10px] text-[#716A63]">From</span>
                <p className="font-serif text-base font-semibold text-[#1D1A17]">
                  {item.price} MAD <span className="text-[11px] font-normal text-[#716A63]">/ person</span>
                </p>
              </div>

              <Link
                href={`/experiences/${item.id}`}
                className="rounded-full bg-[#1D1A17] px-4 py-2 text-xs font-medium text-white shadow-xs transition-all hover:bg-[#C9956B] active:scale-95"
              >
                Book
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}