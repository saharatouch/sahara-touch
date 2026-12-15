import ApartmentCard from "@/components/apartments/ApartmentCard";
import type { Apartment } from "@/types/apartment";

type SimilarApartmentsProps = {
  apartments: Apartment[];
};

export default function SimilarApartments({
  apartments,
}: SimilarApartmentsProps) {
  if (!apartments || apartments.length === 0) {
    return null;
  }

  return (
    <section className="mt-20 sm:mt-24">
      <div className="mb-8 flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9956B]">
          Discover More
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F3040]">
          Similar Stays
        </h2>
        <p className="text-xs sm:text-sm text-gray-500">
          Handpicked premium accommodations you might also enjoy.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {apartments.map((apartment) => (
          <ApartmentCard key={apartment.id} apartment={apartment} />
        ))}
      </div>
    </section>
  );
}