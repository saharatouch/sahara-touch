"use client";

import Link from "next/link";

import FavoriteButton from "@/components/ui/FavoriteButton";
import ListingImage from "@/components/ui/ListingImage";
import Rating from "@/components/ui/Rating";
import ListingBadge from "./ListingBadge";

export type ListingMeta = {
  left?: string;
  center?: string;
  right?: string;
};

export type ListingItem = {
  id: string;

  type: string;

  title: string;

  city?: string;

  description?: string | null;

  price: number;

  /*
   * REAL COVER
   * This must come from listing_images.
   */
  image_url: string | null;

  /*
   * Additional uploaded images.
   */
  image_url_2?: string | null;
  image_url_3?: string | null;
  image_url_4?: string | null;

  rating?: number;

  reviews_count?: number;

  href: string;

  priceLabel?: string;

  meta?: ListingMeta;
};

type Props = {
  item: ListingItem;
};

export default function ListingCard({
  item,
}: Props) {
  /*
   * Only uploaded images.
   *
   * No fallback image.
   */
  const images = [
    item.image_url,
    item.image_url_2,
    item.image_url_3,
    item.image_url_4,
  ].filter(
    (image): image is string =>
      typeof image === "string" &&
      image.trim().length > 0,
  );

  const cover = images[0] ?? null;

  return (
    <article className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* IMAGE */}
      <div className="relative h-64 overflow-hidden bg-[#F8F6F3]">
        {cover ? (
          <Link
            href={item.href}
            className="block h-full w-full"
          >
            <ListingImage
              src={cover}
              alt={item.title}
              priority={false}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
        ) : (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-gray-500">
              No images uploaded
            </p>
          </div>
        )}

        {/* BADGE */}
        <div className="absolute left-4 top-4 z-10">
          <ListingBadge type={item.type} />
        </div>

        {/* FAVORITE */}
        <div
          className="absolute right-4 top-4 z-10"
          onClick={(event) =>
            event.stopPropagation()
          }
        >
          <FavoriteButton
            listingId={item.id}
          />
        </div>

        {/* PHOTO COUNT */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
            {images.length} photos
          </div>
        )}
      </div>

      {/* CONTENT */}
      <Link
        href={item.href}
        className="block"
      >
        <div className="p-5">
          {/* TITLE */}
          <h3 className="line-clamp-1 text-lg font-semibold text-[#111827]">
            {item.title}
          </h3>

          {/* CITY */}
          {item.city && (
            <p className="mt-1 text-sm text-gray-500">
              📍 {item.city}
            </p>
          )}

          {/* META */}
          {item.meta && (
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-500">
              {item.meta.left && (
                <span>
                  {item.meta.left}
                </span>
              )}

              {item.meta.center && (
                <span>
                  {item.meta.center}
                </span>
              )}

              {item.meta.right && (
                <span>
                  {item.meta.right}
                </span>
              )}
            </div>
          )}

          {/* RATING */}
          {typeof item.rating ===
            "number" &&
            typeof item.reviews_count ===
              "number" && (
              <div className="mt-3">
                <Rating
                  rating={item.rating}
                  reviews={
                    item.reviews_count
                  }
                />
              </div>
            )}

          {/* PRICE */}
          <p className="mt-4 text-xl font-bold text-[#C9A96E]">
            {Number(
              item.price ?? 0,
            ).toLocaleString("en-US")}{" "}
            MAD

            {item.priceLabel && (
              <span className="ml-1 text-sm font-normal text-gray-500">
                {item.priceLabel}
              </span>
            )}
          </p>
        </div>
      </Link>
    </article>
  );
}