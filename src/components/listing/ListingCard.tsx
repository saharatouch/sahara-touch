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
  image_url: string;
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

export default function ListingCard({ item }: Props) {
  return (
    <Link href={item.href}>
      <article className="overflow-hidden rounded-2xl border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="relative h-56 w-full">
          <ListingImage
            src={item.image_url}
            alt={item.title}
            className="object-cover"
          />
          <div className="absolute left-3 top-3 z-10">
            <ListingBadge type={item.type} />
          </div>
          <div className="absolute right-3 top-3 z-10">
            <FavoriteButton />
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-semibold">{item.title}</h3>

          {item.city && (
            <p className="mt-1 text-sm text-muted-foreground">
              📍 {item.city}
            </p>
          )}

          {item.meta && (
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
              {item.meta.left && <span>{item.meta.left}</span>}
              {item.meta.center && <span>{item.meta.center}</span>}
              {item.meta.right && <span>{item.meta.right}</span>}
            </div>
          )}

          {typeof item.rating === "number" && typeof item.reviews_count === "number" && (
            <div className="mt-3">
              <Rating rating={item.rating} reviews={item.reviews_count} />
            </div>
          )}

          <p className="mt-4 text-xl font-bold text-[#C9A96E]">
            {item.price} MAD
            {item.priceLabel && (
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                {item.priceLabel}
              </span>
            )}
          </p>
        </div>
      </article>
    </Link>
  );
}
