import Link from "next/link";
import ApartmentCard from "@/components/apartments/ApartmentCard";
import type { Apartment } from "@/types/apartment";

type SimilarListingsProps = {
  listings: Apartment[];
};

export default function SimilarListings({
  listings,
}: SimilarListingsProps) {
  if (listings.length === 0) {
    return null;
  }

  return (
    <section>

      <div className="mb-8 h-px bg-[#ECE7DE]" />

      <div className="mb-8 flex items-end justify-between">

        <div>

          <h3 className="text-3xl font-bold">
            Similar stays
          </h3>

          <p className="mt-2 text-gray-500">
            You may also like these premium accommodations.
          </p>

        </div>

        <Link
          href="/apartments"
          className="
            font-semibold
            text-[#C9956B]
            transition
            hover:underline
          "
        >
          View all
        </Link>

      </div>

      <div className="grid gap-8 md:grid-cols-2">

        {listings.map((listing) => (

          <ApartmentCard
            key={listing.id}
            apartment={listing}
          />

        ))}

      </div>

    </section>
  );
}
