import Link from "next/link";

import ListingImage from "@/components/ui/ListingImage";
import Rating from "@/components/ui/Rating";
import type { Tour } from "@/types/tour";

type Props = {
  tour: Tour;
};

export default function TourCard({ tour }: Props) {
  return (
    <Link href={`/search?service=tours`}>
      <article className="overflow-hidden rounded-xl border bg-muted/20 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="relative h-48 w-full">
          <ListingImage
            src={tour.image_url}
            alt={tour.title}
            className="object-cover"
          />
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold">
            {tour.title}
          </h3>

          <p className="text-sm text-muted-foreground">
            📍 {tour.city}
          </p>

          <p className="mt-2 text-sm">
            ⏳ {tour.duration}
          </p>

          <div className="mt-2">
            <Rating rating={tour.rating} reviews={tour.reviews_count} />
          </div>

          <p className="mt-4 text-xl font-bold text-[#C9A96E]">
            {tour.price} MAD / person
          </p>
        </div>
      </article>
    </Link>
  );
}
