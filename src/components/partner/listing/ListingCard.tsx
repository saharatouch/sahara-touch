"use client";

import Link from "next/link";
import FavoriteButton from "@/components/ui/FavoriteButton";
import ListingImage from "@/components/ui/ListingImage";
import Rating from "@/components/ui/Rating";

// ✅ المسار الصحيح المباشر لمكون نوع الإعلان من مجلد components/listing
import ListingBadge from "@/components/listing/ListingBadge"; 

// ✅ المسار الصحيح لشارة الحالة من نفس المجلد المحالي partner/listing
import ListingStatusBadge from "./ListingStatusBadge"; 
import type { ListingStatus } from "./types";

export type ListingMeta = {
  left?: string;
  center?: string;
  right?: string;
};

export type ListingItemImage = {
  id?: string;
  image_url: string;
  alt_text?: string | null;
  is_cover?: boolean | null;
  sort_order?: number | null;
};

export type ListingItem = {
  id: string;
  type: string;
  title: string;
  city?: string;
  description?: string | null;
  price: number;
  image_url: string | null;
  images?: ListingItemImage[];
  rating?: number;
  reviews_count?: number;
  href: string;
  priceLabel?: string;
  meta?: ListingMeta;
  status?: ListingStatus; // 👈 إضافة نوع الحالة
};

type Props = {
  item: ListingItem;
};

export default function ListingCard({ item }: Props) {
  const images = [...(item.images ?? [])]
    .filter(
      (image) =>
        typeof image.image_url === "string" && image.image_url.trim() !== "",
    )
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  const cover =
    images.find((image) => image.is_cover === true)?.image_url ??
    images[0]?.image_url ??
    item.image_url ??
    null;

  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-[#ECE7DE] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9956B] hover:shadow-md">
      {/* ====================================== */}
      {/* IMAGE CONTAINER */}
      {/* ====================================== */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
        <Link href={item.href} className="block h-full w-full">
          {cover ? (
            <ListingImage
              src={cover}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[10px] text-[#A8A29E]">
              No image
            </div>
          )}

          {/* Soft Gradient Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70" />
        </Link>

        {/* BADGES CONTAINER (Type + Status) */}
        <div className="absolute left-1.5 top-1.5 z-10 flex items-center gap-1.5 scale-75 origin-top-left sm:scale-100 sm:left-2.5 sm:top-2.5">
          <ListingBadge type={item.type} />
          {item.status && <ListingStatusBadge status={item.status} />}
        </div>

        {/* FAVORITE BUTTON */}
        <div className="absolute right-1.5 top-1.5 z-10 scale-75 origin-top-right sm:scale-100 sm:right-2.5 sm:top-2.5">
          <FavoriteButton listingId={item.id} />
        </div>

        {/* PHOTO COUNT */}
        {images.length > 1 && (
          <div className="absolute bottom-1.5 right-1.5 z-10 rounded-full border border-white/20 bg-black/60 px-1.5 py-0.5 text-[9px] sm:text-[10px] text-white backdrop-blur-md">
            {images.length}
          </div>
        )}
      </div>

      {/* ====================================== */}
      {/* CONTENT */}
      {/* ====================================== */}
      <Link href={item.href} className="flex flex-1 flex-col justify-between p-2 sm:p-3.5">
        <div>
          {/* TITLE */}
          <h3 className="line-clamp-1 font-serif text-[11px] sm:text-sm font-bold text-[#16191D] group-hover:text-[#C9956B] transition-colors leading-tight">
            {item.title}
          </h3>

          {/* CITY */}
          {item.city && (
            <p className="mt-0.5 flex items-center gap-0.5 text-[9px] sm:text-xs text-[#78716C] line-clamp-1">
              <span>📍</span>
              <span>{item.city}</span>
            </p>
          )}

          {/* META DATA */}
          {item.meta && (
            <div className="mt-1 flex flex-wrap items-center gap-1 text-[8px] sm:text-[10px] text-[#78716C]">
              {item.meta.left && (
                <span className="rounded bg-[#FAF8F5] px-1 py-0.2 border border-[#ECE7DE] line-clamp-1">
                  {item.meta.left}
                </span>
              )}
              {item.meta.center && (
                <span className="hidden sm:inline-block rounded bg-[#FAF8F5] px-1 py-0.2 border border-[#ECE7DE]">
                  {item.meta.center}
                </span>
              )}
            </div>
          )}
        </div>

        {/* FOOTER: RATING & PRICE */}
        <div className="mt-1.5 border-t border-[#F4EFE6] pt-1 sm:pt-2">
          {/* RATING */}
          {typeof item.rating === "number" && typeof item.reviews_count === "number" && (
            <div className="mb-0.5 scale-90 origin-left sm:scale-100">
              <Rating rating={item.rating} reviews={item.reviews_count} />
            </div>
          )}

          {/* PRICE */}
          <div className="flex items-baseline justify-between">
            <p className="font-serif text-[11px] sm:text-sm font-bold text-[#16191D]">
              {item.price.toLocaleString("en-US")}{" "}
              <span className="text-[9px] sm:text-xs font-semibold text-[#C9956B]">MAD</span>
            </p>
            {item.priceLabel && (
              <span className="text-[8px] sm:text-[10px] text-[#78716C] shrink-0">
                {item.priceLabel}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}