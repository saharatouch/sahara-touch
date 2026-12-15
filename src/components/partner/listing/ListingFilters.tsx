"use client";

import type {
  ListingFilter,
  PartnerListing,
} from "./types";

import { getListingTypeMeta } from "./listingHelpers";

interface ListingFiltersProps {
  listings: PartnerListing[];
  activeFilter: ListingFilter;
  onChange: (
    filter: ListingFilter
  ) => void;
}

const filters: ListingFilter[] = [
  "all",
  "apartment",
  "car",
  "camp",
  "tour",
  "transfer",
  "event",
];

export default function ListingFilters({
  listings,
  activeFilter,
  onChange,
}: ListingFiltersProps) {
  function getCount(
    filter: ListingFilter
  ) {
    if (filter === "all") {
      return listings.length;
    }

    return listings.filter(
      (listing) =>
        listing.type === filter
    ).length;
  }

  return (
    <div className="overflow-x-auto pb-1">
      <div className="flex min-w-max gap-2">
        {filters.map((filter) => {
          const active =
            activeFilter === filter;

          const meta =
            filter === "all"
              ? null
              : getListingTypeMeta(
                  filter
                );

          return (
            <button
              key={filter}
              type="button"
              onClick={() => onChange(filter)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                active
                  ? "border-[#111827] bg-[#111827] text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              {meta?.icon}

              {filter === "all"
                ? "All"
                : meta?.label}

              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  active
                    ? "bg-white/15 text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {getCount(filter)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}