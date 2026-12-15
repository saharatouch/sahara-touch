"use client";

import { SlidersHorizontal } from "lucide-react";

type ResultsHeaderProps = {
  total: number;
  onSortChange?: (value: string) => void;
};

export default function ResultsHeader({
  total,
  onSortChange,
}: ResultsHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b border-[#ECE7DE] pb-4 sm:flex-row sm:items-end sm:justify-between">
      {/* Title & Description */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C9956B]">
          Available Stays
        </p>

        <h2 className="mt-1 font-serif text-xl sm:text-2xl font-normal text-[#1D1A17] tracking-tight">
          {total} {total === 1 ? "Luxury Stay" : "Luxury Stays"}{" "}
          <span className="italic font-serif text-[#C9956B]">Found</span>
        </h2>

        <p className="mt-1 text-xs font-light text-[#716A63] leading-relaxed">
          Carefully selected accommodations across Laayoune & Southern Morocco.
        </p>
      </div>

      {/* Sort Dropdown */}
      <div className="flex items-center gap-2.5 self-start sm:self-auto">
        <span className="flex items-center gap-1.5 text-xs font-medium text-[#716A63]">
          <SlidersHorizontal size={13} className="text-[#C9956B]" />
          Sort by:
        </span>

        <select
          onChange={(e) => onSortChange?.(e.target.value)}
          className="
            rounded-full
            border
            border-[#ECE7DE]
            bg-white
            px-3.5
            py-1.5
            text-xs
            font-medium
            text-[#1D1A17]
            outline-none
            shadow-2xs
            transition-all
            duration-200
            hover:border-[#C9956B]
            focus:border-[#C9956B]
            cursor-pointer
          "
        >
          <option value="recommended">Recommended</option>
          <option value="price_asc">Lowest price</option>
          <option value="price_desc">Highest price</option>
          <option value="rating">Best rating</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  );
}