import type { Apartment } from "@/types/apartment";
import ApartmentCard from "./ApartmentCard";

type ApartmentGridProps = {
  apartments: Apartment[];
};

export default function ApartmentGrid({ apartments }: ApartmentGridProps) {
  if (!apartments || apartments.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-lg font-medium text-gray-600">
          لم يتم العثور على أي عقارات تطابق بحثك.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {apartments.map((apartment) => (
        <ApartmentCard key={apartment.id} apartment={apartment} />
      ))}
    </div>
  );
}