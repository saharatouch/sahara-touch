"use client";

import { useState } from "react";
import ApartmentCard from "@/components/apartments/ApartmentCard";
import type { Apartment } from "@/types/apartment";

type SimilarApartmentsProps = {
  apartments: Apartment[];
};

export default function SimilarApartments({
  apartments,
}: SimilarApartmentsProps) {
  const [highlightFirst, setHighlightFirst] = useState(false);

  if (!apartments || apartments.length === 0) {
    return null;
  }

  return (
    <section className="mt-10 sm:mt-12">
      <div className="mb-4 flex items-end justify-between gap-3 sm:mb-5">
        <div className="min-w-0 flex flex-col gap-0.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9956B]">
            Discover More
          </span>
          <h2 className="font-serif text-xl font-bold text-[#0F3040] sm:text-2xl">
            Similar Stays
          </h2>
          <p className="text-xs text-gray-500">
            Handpicked premium accommodations you might also enjoy.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setHighlightFirst((prev) => !prev)}
          className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold transition-all active:scale-95 ${
            highlightFirst
              ? "border-[#C9956B] bg-[#C9956B] text-white"
              : "border-[#ECE7DE] bg-white text-[#0F3040] hover:border-[#C9956B]"
          }`}
        >
          {highlightFirst ? "Featured On" : "Highlight Top"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
        {apartments.map((apartment, index) => (
          <div
            key={apartment.id}
            className={`min-w-0 rounded-2xl transition-all duration-200 ${
              highlightFirst && index === 0
                ? "ring-2 ring-[#C9956B] ring-offset-2 ring-offset-[#FAF8F5]"
                : ""
            }`}
          >
            <ApartmentCard apartment={apartment} />
          </div>
        ))}
      </div>
    </section>
  );
}