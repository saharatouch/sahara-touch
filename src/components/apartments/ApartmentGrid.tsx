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
      <p className="py-10 text-center text-muted-foreground">
        No apartments found.
      </p>
    );
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {apartments.map((apartment) => (
        <ApartmentCard
          key={apartment.id}
          apartment={apartment}
        />
      ))}
    </div>
  );
}