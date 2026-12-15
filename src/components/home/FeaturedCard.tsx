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
          flex
          flex-row
          sm:flex-col
          overflow-hidden
          rounded-2xl
          sm:rounded-3xl
          border
          border-[#ECE6DE]
          bg-white
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-[0_15px_40px_rgba(0,0,0,.08)]
        "
      >
        {/* Header Image Container */}
        <div className="relative w-28 xs:w-36 sm:w-full h-auto sm:h-52 shrink-0 overflow-hidden">
          <ListingImage
            src={apartment.image_url}
            alt={apartment.title}
            priority={false}
            className="
              h-full
              w-full
              object-cover
              transition-all
              duration-500
              group-hover:scale-105
            "
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent hidden sm:block" />

          {/* Badge - Hidden on mobile row to keep it clean */}
          <div className="absolute left-2 top-2 sm:left-4 sm:top-4 hidden sm:block">
            <span
              className="
                rounded-full
                bg-white/90
                px-2.5
                py-1
                text-[10px]
                font-semibold
                uppercase
                tracking-wider
                text-[#161616]
                backdrop-blur-md
              "
            >
              Luxury Stay
            </span>
          </div>

          {/* Favorite Button */}
          <div className="absolute right-2 top-2 sm:right-4 sm:top-4">
            <FavoriteButton />
          </div>

          {/* Rating */}
          <div
            className="
              absolute
              bottom-2
              left-2
              sm:bottom-4
              sm:left-4
              flex
              items-center
              gap-1
              rounded-full
              bg-white/90
              px-2
              py-0.5
              sm:px-2.5
              sm:py-1
              backdrop-blur-md
            "
          >
            <Star
              size={11}
              className="fill-[#C9956B] text-[#C9956B]"
            />

            <span className="text-[11px] sm:text-xs font-bold text-[#161616]">
              {apartment.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-4">
          <div className="space-y-1 sm:space-y-2">
            <div className="flex items-center gap-1 text-[#C9956B]">
              <MapPin size={12} />
              <span className="text-[11px] sm:text-xs font-medium">
                {apartment.city}
              </span>
            </div>

            <h3 className="text-xs sm:text-lg font-bold leading-snug text-[#161616] line-clamp-1">
              {apartment.title}
            </h3>

            {/* Amenities Features */}
            <div className="flex items-center gap-2 text-gray-500 pt-0.5">
              <div className="flex items-center gap-1">
                <BedDouble size={12} />
                <span className="text-[10px] sm:text-xs">{apartment.bedrooms} Bds</span>
              </div>

              <div className="flex items-center gap-1">
                <Bath size={12} />
                <span className="text-[10px] sm:text-xs">{apartment.bathrooms} Ba</span>
              </div>

              <div className="flex items-center gap-1">
                <Users size={12} />
                <span className="text-[10px] sm:text-xs">{apartment.guests} G</span>
              </div>
            </div>
          </div>

          <div className="h-px bg-[#ECE7DE] my-1.5 hidden sm:block" />

          {/* Card Footer: Price & CTA */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-baseline gap-1">
              <span className="text-sm sm:text-xl font-extrabold text-[#C9956B]">
                {apartment.price.toLocaleString()}
              </span>

              <span className="text-[9px] sm:text-[10px] text-gray-500">
                {apartment.currency} / night
              </span>
            </div>

            <span
              className="
                rounded-full
                bg-[#F7F3ED]
                px-2.5
                py-1
                sm:px-3.5
                sm:py-1.5
                text-[10px]
                sm:text-xs
                font-semibold
                text-[#C9956B]
                transition-all
                duration-300
                group-hover:bg-[#C9956B]
                group-hover:text-white
              "
            >
              View
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}