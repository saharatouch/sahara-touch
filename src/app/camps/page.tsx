import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import CampHero from "@/components/camps/CampHero";
import CampFilters from "@/components/camps/CampFilters";
import CampGrid from "@/components/camps/CampGrid";
import Pagination from "@/components/camps/Pagination";

// 👈 Bdli getCamps b-getCampsListings hna
import { getCampsListings } from "@/lib/repositories/camps";

type CampsPageProps = {
  searchParams: Promise<{
    location?: string;
    rating?: string;
    capacity?: string;
    search?: string;
  }>;
};

export default async function CampsPage({ searchParams }: CampsPageProps) {
  const resolvedParams = await searchParams;

  let camps: any[] = [];

  try {
    const minRating =
      resolvedParams.rating && resolvedParams.rating !== "Any"
        ? Number(resolvedParams.rating)
        : undefined;

    const capacity =
      resolvedParams.capacity && resolvedParams.capacity !== "Any"
        ? Number(resolvedParams.capacity)
        : undefined;

    // 👈 Call getCampsListings hna
    camps = await getCampsListings();
  } catch (error) {
    console.error("Failed to load camps:", error);
    camps = [];
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF8F5]">
        <CampHero />

        {/* Results Section */}
        <section className="py-8 sm:py-12">
          <STContainer>
            {/* Filter Bar */}
            <CampFilters />

            {/* Grid Layout */}
            <CampGrid camps={camps} />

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