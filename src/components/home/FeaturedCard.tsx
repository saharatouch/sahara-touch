import Link from "next/link";
import {
  BedDouble,
  Bath,
  Users,
  Star,
  MapPin,
} from "lucide-react";

import ListingImage from "@/components/ui/ListingImage";
import FavoriteButton from "@/components/ui/FavoriteButton";

import type { Apartment } from "@/types/apartment";

type FeaturedCardProps = {
  apartment: Apartment;
};

export default function FeaturedCard({
  apartment,
}: FeaturedCardProps) {
  return (
    <Link href={`/apartments/${apartment.slug}`}>
      <article
        className="
          group
          overflow-hidden
          rounded-[34px]
          border
          border-[#ECE6DE]
          bg-white
          transition-all
          duration-500
          hover:-translate-y-2
          hover:shadow-[0_25px_80px_rgba(0,0,0,.12)]
        "
      >
        <div className="relative h-[320px] overflow-hidden">
          <ListingImage
            src={apartment.image_url}
            alt={apartment.title}
            priority={false}
            className="
              object-cover
              transition-all
              duration-700
              group-hover:scale-110
            "
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          <div className="absolute left-5 top-5">
            <span
              className="
                rounded-full
                bg-white/90
                px-4
                py-2
                text-xs
                font-semibold
                uppercase
                tracking-wider
                backdrop-blur-xl
              "
            >
              Luxury Stay
            </span>
          </div>

          <div className="absolute right-5 top-5">
            <FavoriteButton />
          </div>

          <div
            className="
              absolute
              bottom-5
              left-5
              flex
              items-center
              gap-2
              rounded-full
              bg-white/90
              px-4
              py-2
              backdrop-blur-xl
            "
          >
            <Star
              size={16}
              className="fill-[#C9956B] text-[#C9956B]"
            />

            <span className="text-sm font-semibold">
              {apartment.rating.toFixed(1)}
            </span>

            <span className="text-sm text-gray-500">
              ({apartment.reviews_count})
            </span>
          </div>
        </div>

        <div className="space-y-6 p-7">
          <div>
            <div className="flex items-center gap-2 text-[#C9956B]">
              <MapPin size={16} />

              <span className="text-sm font-medium">
                {apartment.city}
              </span>
            </div>

            <h3 className="mt-3 text-[26px] font-bold leading-tight">
              {apartment.title}
            </h3>
          </div>

          <div className="flex items-center gap-6 text-gray-500">
            <div className="flex items-center gap-2">
              <BedDouble size={18} />

              <span className="text-sm">
                {apartment.bedrooms} Beds
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Bath size={18} />

              <span className="text-sm">
                {apartment.bathrooms} Baths
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Users size={18} />

              <span className="text-sm">
                {apartment.guests} Guests
              </span>
            </div>
          </div>

          <div className="h-px bg-[#ECE7DE]" />

          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Starting from
              </p>

              <div className="mt-1 flex items-end gap-1">
                <span className="text-3xl font-bold text-[#C9956B]">
                  {apartment.price.toLocaleString()}
                </span>

                <span className="pb-1 text-sm text-gray-500">
                  {apartment.currency} / night
                </span>
              </div>
            </div>

            <span
              className="
                rounded-full
                bg-[#F7F3ED]
                px-6
                py-3
                text-sm
                font-semibold
                text-[#C9956B]
                transition-all
                duration-300
                group-hover:bg-[#C9956B]
                group-hover:text-white
              "
            >
              View Details
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}