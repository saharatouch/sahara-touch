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

export type ListingItemImage = {
  id?: string;
  listing_id?: string;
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
};

// 🔴 إضافة تعريف Props الناقص
export type Props = {
  item: ListingItem;
};

export default function ListingCard({ item }: Props) {
  /*
   * Only real images supplied by Supabase.
   */
  const images = (item.images ?? [])
    .filter(
      (image) =>
        typeof image.image_url === "string" &&
        image.image_url.trim().length > 0,
    )
    .sort(
      (a, b) =>
        (a.sort_order ?? 0) -
        (b.sort_order ?? 0),
    );

  const cover =
    images.find(
      (image) => image.is_cover === true,
    )?.image_url ??
    images[0]?.image_url ??
    item.image_url ??
    null;

  return (
    <article
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white
        shadow-sm
        transition
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >
      {/* =====================================================
          IMAGE
      ===================================================== */}

      <Link
        href={item.href}
        className="block"
      >
        <div
          className="
            relative
            aspect-[4/3]
            overflow-hidden
            bg-gray-100
          "
        >
          {cover ? (
            <ListingImage
              src={cover}
              alt={item.title}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="
                object-cover
                transition
                duration-500
                group-hover:scale-105
              "
            />
          ) : (
            /*
             * NO fake image.
             *
             * If the partner didn't upload an image,
             * simply show an empty neutral area.
             */
            <div
              className="
                flex
                h-full
                w-full
                items-center
                justify-center
                bg-gray-100
                text-sm
                text-gray-400
              "
            >
              No image
            </div>
          )}

          {/* Gradient */}

          {cover && (
            <div
              className="
                pointer-events-none
                absolute
                inset-0
                bg-gradient-to-t
                from-black/30
                via-transparent
                to-transparent
              "
            />
          )}

          {/* Type badge */}

          <div className="absolute left-4 top-4">
            <ListingBadge
              type={item.type}
            />
          </div>
        </div>
      </Link>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="p-5">
        {/* TITLE + FAVORITE */}

        <div
          className="
            flex
            items-start
            justify-between
            gap-4
          "
        >
          <Link
            href={item.href}
            className="min-w-0"
          >
            <h3
              className="
                line-clamp-2
                text-lg
                font-semibold
                text-[#111827]
                transition
                hover:text-[#C9956B]
              "
            >
              {item.title}
            </h3>
          </Link>

          <div className="-mt-1 shrink-0">
            <FavoriteButton
              listingId={item.id}
            />
          </div>
        </div>

        {/* =====================================================
            CITY
        ===================================================== */}

        {item.city && (
          <p className="mt-2 text-sm text-gray-500">
            📍 {item.city}
          </p>
        )}

        {/* =====================================================
            META
        ===================================================== */}

        {item.meta && (
          <div
            className="
              mt-3
              flex
              flex-wrap
              gap-3
              text-sm
              text-gray-500
            "
          >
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

        {/* =====================================================
            RATING
        ===================================================== */}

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

        {/* =====================================================
            PRICE
        ===================================================== */}

        <Link
          href={item.href}
          className="mt-4 block"
        >
          <p
            className="
              text-xl
              font-bold
              text-[#C9A96E]
            "
          >
            {item.price.toLocaleString(
              "en-US",
            )}{" "}
            MAD

            {item.priceLabel && (
              <span
                className="
                  ml-1
                  text-sm
                  font-normal
                  text-gray-500
                "
              >
                {item.priceLabel}
              </span>
            )}
          </p>
        </Link>
      </div>
    </article>
  );
}