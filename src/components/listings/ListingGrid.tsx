import ListingCard, {
  ListingCardProps,
} from "./ListingCard";

type ListingGridProps = {
  listings: ListingCardProps[];
};

export default function ListingGrid({
  listings,
}: ListingGridProps) {
  if (listings.length === 0) {
    return (
      <div className="flex h-72 items-center justify-center rounded-3xl border border-dashed border-[#E9DFD2] bg-[#FAF8F5]">
        <div className="text-center">
          <h3 className="text-xl font-semibold">
            No listings found
          </h3>

          <p className="mt-2 text-gray-500">
            Try changing your search criteria.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section
      className="
        grid
        gap-8
        sm:grid-cols-2
        xl:grid-cols-3
      "
    >
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          {...listing}
        />
      ))}
    </section>
  );
}