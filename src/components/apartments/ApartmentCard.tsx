import FavoriteButton from "@/components/ui/FavoriteButton";
import ListingImage from "@/components/ui/ListingImage";
import Rating from "@/components/ui/Rating";
import Link from "next/link";
import type { Apartment } from "@/types/apartment";

type ApartmentCardProps = {
  apartment: Apartment;
};

export default function ApartmentCard({
  apartment,
}: ApartmentCardProps) {
  return (
    <Link href={`/apartments/${apartment.id}`}>
      <article className="overflow-hidden rounded-xl border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="relative h-56 w-full">
          <ListingImage
            src={apartment.image_url}
            alt={apartment.title}
            className="object-cover"
          />
          <div className="absolute right-3 top-3 z-10">
            <FavoriteButton />
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold">
            {apartment.title}
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            📍 {apartment.city}
          </p>

          <div className="mt-3 flex gap-4 text-sm text-muted-foreground">
            <span>🛏 {apartment.bedrooms}</span>
            <span>🛁 {apartment.bathrooms}</span>
            <span>👥 {apartment.guests}</span>
          </div>

          <div className="mt-3">
            <Rating
              rating={apartment.rating}
              reviews={apartment.reviews_count}
            />
          </div>

          <p className="mt-4 text-xl font-bold text-[#C9A96E]">
            {apartment.price} MAD / night
          </p>
        </div>
      </article>
    </Link>
  );
}
