import type { Apartment } from "@/types/apartment";
import ApartmentCard from "./ApartmentCard";

type ApartmentGridProps = {
  apartments: Apartment[];
};

function isRealListing(apartment: Apartment): boolean {
  if (!apartment || !apartment.id) return false;

  const title = String(apartment.title ?? "").trim();
  const price = Number(apartment.price ?? 0);
  if (!title || price <= 0) return false;

  const idLower = String(apartment.id).toLowerCase();
  const titleLower = title.toLowerCase();
  const isMockMarker =
    idLower.startsWith("mock") ||
    idLower.startsWith("demo") ||
    idLower.startsWith("test") ||
    titleLower.includes("[mock]") ||
    titleLower.includes("[demo]") ||
    titleLower.includes("[test]") ||
    Boolean((apartment as any).is_mock) ||
    Boolean((apartment as any).is_demo);

  if (isMockMarker) return false;

  const status = (apartment as any).status;
  if (status && status !== "approved" && status !== "published" && status !== "active") {
    return false;
  }

  return true;
}

export default function ApartmentGrid({ apartments }: ApartmentGridProps) {
  const realApartments = Array.isArray(apartments)
    ? apartments.filter(isRealListing)
    : [];

  if (realApartments.length === 0) {
    return (
      <div className="rounded-2xl border border-[#ECE7DE] bg-white py-12 text-center shadow-2xs">
        <p className="text-sm font-medium text-gray-600 sm:text-base">
          لم يتم العثور على أي إعلانات حقيقية مطابقة حالياً.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
      {realApartments.map((apartment) => (
        <ApartmentCard key={apartment.id} apartment={apartment} />
      ))}
    </div>
  );
}