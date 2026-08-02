import Link from "next/link";
import {
  MapPin,
  Heart,
  Star,
  Camera,
} from "lucide-react";

import ListingImage from "@/components/ui/ListingImage";

import type { Apartment } from "@/types/apartment";

type ApartmentCardProps = {
  apartment: Apartment;
};

export default function ApartmentCard({
  apartment,
}: ApartmentCardProps) {
console.log("IMAGE URL:", apartment.image_url);
  return (
    <Link
      href={`/apartments/${apartment.slug}`}
      className="group block"
    >
      <article
        className="
        overflow-hidden
        rounded-[34px]
        border
        border-[#ECE7DE]
        bg-white
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#D7B38A]
        hover:shadow-[0_30px_80px_rgba(0,0,0,.12)]
      "
      >
        {/* IMAGE */}

        <div className="relative overflow-hidden">

          <ListingImage
            src={apartment.image_url}
            alt={apartment.title}
            className="
            h-[360px]
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
          />

          {/* Overlay */}

          <div
            className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/70
            via-black/10
            to-transparent
          "
          />

          {/* Favorite */}

          <button
            className="
            absolute
            right-5
            top-5
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-white/20
            bg-white/15
            text-white
            backdrop-blur-xl
            transition-all
            duration-300
            hover:scale-110
            hover:bg-[#C9956B]
          "
          >
            <Heart size={20} />
          </button>

          {/* Badge */}

          <div
            className="
            absolute
            left-5
            top-5
            rounded-full
            bg-white
            px-4
            py-2
            text-xs
            font-semibold
            text-[#C9956B]
            shadow-lg
          "
          >
            Guest Favorite
          </div>

          {/* Gallery */}

          <div
            className="
            absolute
            right-5
            bottom-5
            flex
            items-center
            gap-2
            rounded-full
            bg-black/45
            px-3
            py-2
            text-white
            backdrop-blur-xl
          "
          >
            <Camera size={15} />

            <span className="text-xs">
              12 Photos
            </span>

          </div>

          {/* Rating */}

          <div
            className="
            absolute
            left-5
            bottom-5
            flex
            items-center
            gap-3
          "
          >

            <div
              className="
              flex
              items-center
              gap-2
              rounded-full
              bg-white
              px-4
              py-2
              shadow-xl
            "
            >

              <Star
                size={16}
                className="fill-[#C9956B] text-[#C9956B]"
              />

              <span className="font-bold">
                {apartment.rating}
              </span>

            </div>

          </div>

        </div>
        {/* CONTENT */}

        <div className="space-y-6 p-7">

          {/* Title */}

          <div>

            <h3
              className="
              line-clamp-1
              text-[28px]
              font-bold
              tracking-tight
              text-[#181818]
            "
            >
              {apartment.title}
            </h3>

            <div
              className="
              mt-3
              flex
              items-center
              gap-2
              text-[15px]
              text-gray-500
            "
            >

              <MapPin
                size={17}
                className="text-[#C9956B]"
              />

              <span>
                {apartment.city}
              </span>

              <span>•</span>

              <span>Southern Morocco</span>

            </div>

          </div>

          {/* FEATURES */}

          <div className="flex flex-wrap gap-3">

            <div
              className="
              rounded-full
              bg-[#F8F6F3]
              px-4
              py-2
              text-sm
              font-medium
            "
            >
              🛏 {apartment.bedrooms} Bedrooms
            </div>

            <div
              className="
              rounded-full
              bg-[#F8F6F3]
              px-4
              py-2
              text-sm
              font-medium
            "
            >
              🛁 {apartment.bathrooms} Bathrooms
            </div>

            <div
              className="
              rounded-full
              bg-[#F8F6F3]
              px-4
              py-2
              text-sm
              font-medium
            "
            >
              👥 {apartment.guests} Guests
            </div>

          </div>

          {/* FOOTER */}

          <div
            className="
            flex
            items-end
            justify-between
            border-t
            border-[#ECE7DE]
            pt-6
          "
          >

            <div>

              <p className="text-sm text-gray-500">
                From
              </p>

              <div className="flex items-end gap-2">

                <span
                  className="
                  text-3xl
                  font-bold
                  text-[#181818]
                "
                >
                  {apartment.price} MAD
                </span>

                <span className="pb-1 text-gray-500">
                  / night
                </span>

              </div>

            </div>

            <div
              className="
              rounded-2xl
              bg-[#C9956B]
              px-7
              py-3
              font-semibold
              text-white
              transition-all
              duration-300
              group-hover:translate-x-1
              group-hover:bg-[#B8865E]
            "
            >
              View Details →
            </div>

          </div>

        </div>

      </article>

    </Link>
  );
}