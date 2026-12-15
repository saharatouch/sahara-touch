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
    <Link href={`/apartments/${apartment.slug}`} className="block">
      <article
        className="
          group
          flex
          flex-row
          sm:flex-col
          overflow-hidden
          rounded-xl
          sm:rounded-2xl
          border
          border-[#ECE6DE]
          bg-white
          transition-all
          duration-300
          hover:-translate-y-0.5
          hover:border-[#C9956B]/40
          hover:shadow-md
        "
      >
        {/* Header Image Container */}
        <div className="relative h-auto w-24 shrink-0 overflow-hidden sm:h-40 sm:w-full">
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

          <div className="absolute inset-0 hidden bg-gradient-to-t from-black/50 via-transparent to-transparent sm:block" />

          {/* Badge */}
          <div className="absolute start-2 top-2 hidden sm:block">
            <span
              className="
                rounded-full
                bg-white/90
                px-2
                py-0.5
                text-[9px]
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
          <div className="absolute end-1.5 top-1.5 sm:end-2.5 sm:top-2.5">
            <FavoriteButton />
          </div>

          {/* Rating */}
          <div
            className="
              absolute
              bottom-1.5
              start-1.5
              sm:bottom-2.5
              sm:start-2.5
              flex
              items-center
              gap-0.5
              rounded-full
              bg-white/90
              px-1.5
              py-0.5
              backdrop-blur-md
            "
          >
            <Star
              size={10}
              className="fill-[#C9956B] text-[#C9956B]"
            />

            <span className="text-[10px] font-bold text-[#161616]">
              {apartment.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-2 sm:p-3">
          <div className="space-y-0.5 sm:space-y-1">
            <div className="flex items-center gap-1 text-[#C9956B]">
              <MapPin size={10} className="shrink-0" />
              <span className="truncate text-[10px] font-medium">
                {apartment.city}
              </span>
            </div>

            <h3 className="line-clamp-1 text-xs font-bold leading-snug text-[#161616] transition-colors group-hover:text-[#C9956B] sm:text-sm">
              {apartment.title}
            </h3>

            {/* Amenities Features */}
            <div className="flex items-center gap-2 pt-0.5 text-gray-500">
              <div className="flex items-center gap-0.5">
                <BedDouble size={11} className="shrink-0 text-[#C9956B]" />
                <span className="text-[9px] sm:text-[10px]">{apartment.bedrooms} Bds</span>
              </div>

              <div className="flex items-center gap-0.5">
                <Bath size={11} className="shrink-0 text-[#C9956B]" />
                <span className="text-[9px] sm:text-[10px]">{apartment.bathrooms} Ba</span>
              </div>

              <div className="flex items-center gap-0.5">
                <Users size={11} className="shrink-0 text-[#C9956B]" />
                <span className="text-[9px] sm:text-[10px]">{apartment.guests} G</span>
              </div>
            </div>
          </div>

          <div className="my-1.5 hidden h-px bg-[#ECE7DE] sm:block" />

          {/* Card Footer: Price & CTA */}
          <div className="flex items-center justify-between gap-1.5 pt-1">
            <div className="flex min-w-0 items-baseline gap-0.5 truncate">
              <span className="text-xs font-extrabold text-[#C9956B] sm:text-base">
                {apartment.price.toLocaleString()}
              </span>

              <span className="truncate text-[9px] text-gray-500">
                {apartment.currency} / night
              </span>
            </div>

            <span
              className="
                shrink-0
                rounded-full
                bg-[#F7F3ED]
                px-2
                py-0.5
                sm:px-2.5
                sm:py-1
                text-[9px]
                sm:text-[10px]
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