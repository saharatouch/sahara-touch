import ApartmentCard from "./ApartmentCard";
import type { Apartment } from "@/types/apartment";

type ApartmentGridProps = {
  apartments: Apartment[];
};

export default function ApartmentGrid({
  apartments,
}: ApartmentGridProps) {
  if (apartments.length === 0) {
    return (
      <div className="py-24 text-center">
        <h3 className="text-2xl font-bold">
          No stays found
        </h3>

        <p className="mt-3 text-gray-500">
          Try another destination or adjust your filters.
        </p>
      </div>
    );
  }

  return (
    <section className="pb-20">

      <div
        className="
          mx-auto
          grid
          max-w-7xl
          gap-8
          px-6

          md:grid-cols-2
          xl:grid-cols-3
        "
      >
        {apartments.map((apartment) => (
          <ApartmentCard
            key={apartment.id}
            apartment={apartment}
          />
        ))}
      </div>

    </section>
  );
}