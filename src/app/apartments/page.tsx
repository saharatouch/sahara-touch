import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import ApartmentsHero from "@/components/apartments/ApartmentsHero";
import StayFilters from "@/components/apartments/StayFilters";
import ApartmentGrid from "@/components/apartments/ApartmentGrid";
import Pagination from "@/components/apartments/Pagination";

// ⚠️ تأكد من اسم الملف بالضبط (apartments أو apartment)
import { getApartments } from "@/lib/repositories/apartments";

type ApartmentsPageProps = {
  searchParams: Promise<{
    city?: string;
    rating?: string;
    beds?: string;
    search?: string;
  }>;
};

export default async function ApartmentsPage({ searchParams }: ApartmentsPageProps) {
  const resolvedParams = await searchParams;

  let apartments: any[] = [];

  try {
    // التأكد من تحويل القيم بدون مشاكل NaN
    const minRating =
      resolvedParams.rating && resolvedParams.rating !== "Any"
        ? Number(resolvedParams.rating)
        : undefined;

    const bedrooms =
      resolvedParams.beds && resolvedParams.beds !== "Any"
        ? Number(resolvedParams.beds)
        : undefined;

    // استدعاء الدالة
    apartments = await getApartments(); 
  } catch (error) {
    console.error("Failed to load apartments:", error);
    apartments = [];
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF8F5]">
        <ApartmentsHero />

        {/* Results Section */}
        <section className="py-8 sm:py-12">
          <STContainer>
            {/* Filter Bar */}
            <StayFilters />

            {/* Grid Layout */}
            <ApartmentGrid apartments={apartments} />

            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <Pagination />
            </div>
          </STContainer>
        </section>
      </main>
    </>
  );
}