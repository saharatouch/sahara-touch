"use client";

import { Home, MapPin, Star, BedDouble, ArrowUpDown } from "lucide-react";

const propertyTypes = [
  "All",
  "Apartment",
  "Villa",
  "Hotel",
  "Camp",
];

const cities = [
  "Laayoune",
  "Dakhla",
  "Es-Smara",
  "Boujdour",
  "Tan-Tan",
  "Tarfaya",
  "Guelmim",
];

const ratings = [
  "Any",
  "5★",
  "4★+",
  "3★+",
];

const bedrooms = [
  "Any",
  "1+",
  "2+",
  "3+",
  "4+",
];

const sortOptions = [
  "Recommended",
  "Lowest Price",
  "Highest Price",
  "Top Rated",
  "Newest",
];

export default function StayFilters() {
  return (
    <section className="sticky top-[72px] z-30 border-b border-[#ECE7DE] bg-white/90 backdrop-blur-xl">

      <div className="mx-auto max-w-7xl px-6 py-5">

        <div className="flex flex-wrap items-center gap-4">

          {/* Property */}

          <div className="relative">

            <Home
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9956B]"
            />

            <select
              className="
              h-12
              rounded-full
              border
              border-[#ECE7DE]
              bg-white
              pl-10
              pr-8
              text-sm
              font-medium
              outline-none
              transition
              hover:border-[#C9956B]
              focus:border-[#C9956B]
            "
            >
              {propertyTypes.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

          </div>

          {/* City */}

          <div className="relative">

            <MapPin
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9956B]"
            />

            <select
              className="
              h-12
              rounded-full
              border
              border-[#ECE7DE]
              bg-white
              pl-10
              pr-8
              text-sm
              font-medium
              outline-none
              transition
              hover:border-[#C9956B]
              focus:border-[#C9956B]
            "
            >
              {cities.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

          </div>

          {/* Rating */}

          <div className="relative">

            <Star
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9956B]"
            />

            <select
              className="
              h-12
              rounded-full
              border
              border-[#ECE7DE]
              bg-white
              pl-10
              pr-8
              text-sm
              font-medium
              outline-none
              transition
              hover:border-[#C9956B]
              focus:border-[#C9956B]
            "
            >
              {ratings.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

          </div>
          {/* Bedrooms */}

          <div className="relative">

            <BedDouble
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9956B]"
            />

            <select
              className="
              h-12
              rounded-full
              border
              border-[#ECE7DE]
              bg-white
              pl-10
              pr-8
              text-sm
              font-medium
              outline-none
              transition
              hover:border-[#C9956B]
              focus:border-[#C9956B]
            "
            >
              {bedrooms.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

          </div>

          {/* Budget */}

          <button
            className="
            h-12
            rounded-full
            border
            border-[#ECE7DE]
            bg-white
            px-6
            text-sm
            font-medium
            transition
            hover:border-[#C9956B]
            hover:text-[#C9956B]
          "
          >
            Budget
          </button>

          {/* Sort */}

          <div className="relative ml-auto">

            <ArrowUpDown
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C9956B]"
            />

            <select
              className="
              h-12
              rounded-full
              border
              border-[#ECE7DE]
              bg-white
              pl-10
              pr-8
              text-sm
              font-medium
              outline-none
              transition
              hover:border-[#C9956B]
              focus:border-[#C9956B]
            "
            >
              {sortOptions.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

          </div>

          {/* Reset */}

          <button
            className="
            h-12
            rounded-full
            bg-[#C9956B]
            px-7
            text-sm
            font-semibold
            text-white
            transition-all
            duration-300
            hover:bg-[#B8865E]
            hover:shadow-lg
          "
          >
            Reset Filters
          </button>

        </div>

      </div>

    </section>
  );
}