"use client";

import DeleteListingDialog from "@/components/partner/listing/DeleteListingDialog";

import {
  deleteListing,
} from "@/app/partner/listings/actions";

import {
  useMemo,
  useState,
  useTransition,
} from "react";

import {
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import Link from "next/link";

import ListingCard from "./ListingCard";
import ListingFilters from "./ListingFilters";

import {
  filterListings,
} from "./listingHelpers";

import type {
  ListingFilter,
  PartnerListing,
} from "./types";

interface MyListingsClientProps {
  listings: PartnerListing[];
  showSuccess?: boolean;
}

export default function MyListingsClient({
  listings: initialListings,
  showSuccess = false,
}: MyListingsClientProps) {
  /*
  |--------------------------------------------------------------------------
  | FILTER
  |--------------------------------------------------------------------------
  */

  const [
    activeFilter,
    setActiveFilter,
  ] = useState<ListingFilter>(
    "all"
  );

  /*
  |--------------------------------------------------------------------------
  | SEARCH
  |--------------------------------------------------------------------------
  */

  const [
    search,
    setSearch,
  ] = useState("");

  /*
  |--------------------------------------------------------------------------
  | LISTINGS
  |--------------------------------------------------------------------------
  */

  const [
    listings,
    setListings,
  ] = useState<PartnerListing[]>(
    initialListings
  );

  /*
  |--------------------------------------------------------------------------
  | DELETE STATE
  |--------------------------------------------------------------------------
  */

  const [
    isPending,
    startTransition,
  ] = useTransition();

  const [
    deletingId,
    setDeletingId,
  ] = useState<string | null>(
    null
  );

  /*
  |--------------------------------------------------------------------------
  | DELETE LISTING
  |--------------------------------------------------------------------------
  */

  function handleDeleteListing(
    listingId: string
  ) {
    setDeletingId(
      listingId
    );

    startTransition(
      async () => {
        try {
          const result =
            await deleteListing(
              listingId
            );

          if (
            !result.success
          ) {
            throw new Error(
              result.error
            );
          }

          /*
           * Remove the listing
           * immediately from the
           * current UI.
           */

          setListings(
            (current) =>
              current.filter(
                (item) =>
                  item.id !==
                  listingId
              )
          );
        } catch (error) {
          console.error(
            "Delete listing error:",
            error
          );

          window.alert(
            error instanceof Error
              ? error.message
              : "Failed to delete listing."
          );
        } finally {
          setDeletingId(
            null
          );
        }
      }
    );
  }

  /*
  |--------------------------------------------------------------------------
  | FILTERED LISTINGS
  |--------------------------------------------------------------------------
  */

  const filteredListings =
    useMemo(() => {
      /*
       * TYPE FILTER
       */

      const byType =
        filterListings(
          listings,
          activeFilter
        );

      /*
       * SEARCH
       */

      const query =
        search
          .trim()
          .toLowerCase();

      if (!query) {
        return byType;
      }

      return byType.filter(
        (listing) => {
          const title =
            listing.title
              ?.toLowerCase() ??
            "";

          const city =
            listing.city?.name
              ?.toLowerCase() ??
            "";

          const type =
            listing.type
              ?.toLowerCase() ??
            "";

          return (
            title.includes(
              query
            ) ||
            city.includes(
              query
            ) ||
            type.includes(
              query
            )
          );
        }
      );
    }, [
      listings,
      activeFilter,
      search,
    ]);

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <div className="space-y-8">
      {/* ===================================================== */}
      {/* SUCCESS */}
      {/* ===================================================== */}

      {showSuccess && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4">
          <p className="font-semibold text-emerald-800">
            Listing submitted
            successfully
          </p>

          <p className="mt-1 text-sm text-emerald-700">
            Your listing has been
            saved and is waiting
            for review.
          </p>
        </div>
      )}

      {/* ===================================================== */}
      {/* HEADER */}
      {/* ===================================================== */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C9956B]">
            Partner dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] md:text-4xl">
            My Listings
          </h1>

          <p className="mt-2 max-w-2xl text-gray-500">
            Manage your stays,
            cars, camps, tours,
            transfers and events
            from one place.
          </p>
        </div>

        <Link
          href="/partner/listings/new"
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-[#111827]
            px-5
            py-3
            text-sm
            font-semibold
            text-white
            transition
            hover:bg-black
          "
        >
          <Plus className="size-4" />

          Add new listing
        </Link>
      </div>

      {/* ===================================================== */}
      {/* SEARCH + FILTERS */}
      {/* ===================================================== */}

      {listings.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 md:flex-row">
            {/* SEARCH */}

            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />

              <input
                value={search}
                onChange={(
                  event
                ) =>
                  setSearch(
                    event.target.value
                  )
                }
                placeholder="Search your listings..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  py-3.5
                  pl-11
                  pr-4
                  text-sm
                  outline-none
                  transition
                  focus:border-[#C9956B]
                  focus:ring-2
                  focus:ring-[#C9956B]/10
                "
              />
            </div>

            {/* FILTER BUTTON */}

            <button
              type="button"
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-gray-200
                bg-white
                px-5
                py-3
                text-sm
                font-semibold
                text-gray-700
                transition
                hover:bg-gray-50
              "
            >
              <SlidersHorizontal className="size-4" />

              Filters
            </button>
          </div>

          <ListingFilters
            listings={listings}
            activeFilter={
              activeFilter
            }
            onChange={
              setActiveFilter
            }
          />
        </div>
      )}

      {/* ===================================================== */}
      {/* RESULTS */}
      {/* ===================================================== */}

      {listings.length === 0 ? (
        <EmptyListings />
      ) : filteredListings.length ===
        0 ? (
        <NoResults
          onClear={() => {
            setSearch("");
            setActiveFilter(
              "all"
            );
          }}
        />
      ) : (
        <>
          {/* RESULTS COUNT */}

          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-900">
                {
                  filteredListings.length
                }
              </span>{" "}
              listing
              {filteredListings.length !==
              1
                ? "s"
                : ""}
            </p>
          </div>

          {/* LISTINGS GRID */}

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredListings.map(
              (listing) => {
                const isDeleting =
                  isPending &&
                  deletingId ===
                    listing.id;

                return (
                  <div
                    key={
                      listing.id
                    }
                    className="relative"
                  >
                    {/* CARD */}

                    <ListingCard
                      listing={
                        listing
                      }
                    />

                    {/* DELETE */}

                    <div className="absolute right-3 top-3 z-20">
                      <DeleteListingDialog
                        listingId={
                          listing.id
                        }
                        listingTitle={
                          listing.title
                        }
                        onConfirm={
                          handleDeleteListing
                        }
                      />
                    </div>

                    {/* DELETE OVERLAY */}

                    {isDeleting && (
                      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-3xl bg-white/40 backdrop-blur-[1px]">
                        <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-lg">
                          Deleting...
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
            )}
          </div>
        </>
      )}
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| EMPTY LISTINGS
|--------------------------------------------------------------------------
*/

function EmptyListings() {
  return (
    <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
      <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#FBF7F2] text-3xl">
        🏠
      </div>

      <h2 className="mt-5 text-xl font-bold text-[#111827]">
        No listings yet
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
        Create your first
        listing and start
        offering your service
        to travelers.
      </p>

      <Link
        href="/partner/listings/new"
        className="
          mt-6
          inline-flex
          items-center
          gap-2
          rounded-xl
          bg-[#111827]
          px-5
          py-3
          text-sm
          font-semibold
          text-white
          hover:bg-black
        "
      >
        <Plus className="size-4" />

        Create listing
      </Link>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| NO RESULTS
|--------------------------------------------------------------------------
*/

function NoResults({
  onClear,
}: {
  onClear: () => void;
}) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center">
      <div className="text-4xl">
        🔎
      </div>

      <h2 className="mt-4 text-xl font-bold text-[#111827]">
        No listings found
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Try another search or
        category.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="
          mt-5
          rounded-xl
          border
          border-gray-200
          px-5
          py-2.5
          text-sm
          font-semibold
          text-gray-700
          hover:bg-gray-50
        "
      >
        Clear filters
      </button>
    </div>
  );
}