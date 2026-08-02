"use client";

import { Heart, Share2, MapPin, Star } from "lucide-react";

type ApartmentHeaderProps = {
  title: string;
  city: string;
  rating: number;
  reviews: number;
};

export default function ApartmentHeader({
  title,
  city,
  rating,
  reviews,
}: ApartmentHeaderProps) {
  return (
    <section className="mb-10">

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">

        {/* LEFT */}

        <div className="flex-1">

          <span
            className="
            inline-flex
            items-center
            rounded-full
            bg-[#F7ECDF]
            px-4
            py-2
            text-xs
            font-semibold
            uppercase
            tracking-[0.22em]
            text-[#C9956B]
          "
          >
            Premium Stay
          </span>

          <h1
            className="
            mt-5
            text-5xl
            font-bold
            tracking-tight
            text-[#181818]
          "
          >
            {title}
          </h1>

          <div
            className="
            mt-6
            flex
            flex-wrap
            items-center
            gap-5
          "
          >

            <div className="flex items-center gap-2">

              <Star
                size={18}
                className="fill-[#C9956B] text-[#C9956B]"
              />

              <span className="font-semibold">
                {rating}
              </span>

              <span className="text-gray-500">
                ({reviews} reviews)
              </span>

            </div>

            <span className="h-5 w-px bg-gray-300" />

            <div className="flex items-center gap-2 text-gray-600">

              <MapPin
                size={18}
                className="text-[#C9956B]"
              />

              <span>
                {city}
              </span>

              <span>•</span>

              <span>Southern Morocco</span>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-4">

          <button
            className="
            flex
            items-center
            gap-2
            rounded-2xl
            border
            border-[#ECE7DE]
            bg-white
            px-5
            py-3
            transition
            hover:border-[#C9956B]
          "
          >

            <Share2 size={18} />

            Share

          </button>

          <button
            className="
            flex
            items-center
            gap-2
            rounded-2xl
            border
            border-[#ECE7DE]
            bg-white
            px-5
            py-3
            transition
            hover:border-[#C9956B]
          "
          >

            <Heart size={18} />

            Save

          </button>

        </div>

      </div>

    </section>
  );
}