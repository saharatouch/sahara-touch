import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import TransportHero from "@/components/transport/TransportHero";
import TransportFilters from "@/components/transport/TransportFilters";
import TransportGrid from "@/components/transport/TransportGrid";
import Pagination from "@/components/transport/Pagination";
import { TransportsRepository } from "@/lib/repositories/transports";

type SearchParams = Promise<{
  search?: string;
  category?: string;
  transmission?: string;
  fuel?: string;
  page?: string;
}>;

export default async function TransportPage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;

  // 1. جلب جميع الخدمات من Supabase
  const allTransports = await TransportsRepository.getAllTransports();

  // 2. تصفية البيانات (Filtering)
  const searchTerm = searchParams.search?.toLowerCase() || "";
  const selectedCategory = searchParams.category || "all";
  const selectedTransmission = searchParams.transmission || "all";
  const selectedFuel = searchParams.fuel || "all";

  const filteredTransports = allTransports.filter((item) => {
    const matchesSearch =
      !searchTerm ||
      item.title.toLowerCase().includes(searchTerm) ||
      (item.brand && item.brand.toLowerCase().includes(searchTerm)) ||
      (item.model && item.model.toLowerCase().includes(searchTerm));

    const matchesCategory =
      selectedCategory === "all" ||
      item.brand?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesTransmission =
      selectedTransmission === "all" ||
      item.transmission?.toLowerCase() === selectedTransmission.toLowerCase();

    const matchesFuel =
      selectedFuel === "all" ||
      item.fuel?.toLowerCase() === selectedFuel.toLowerCase();

    return matchesSearch && matchesCategory && matchesTransmission && matchesFuel;
  });

  // 3. التقسيم إلى صفحات (Pagination)
  const currentPage = Number(searchParams.page) || 1;
  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredTransports.length / itemsPerPage);

  const paginatedTransports = filteredTransports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FDFBF7]">
      <Navbar />

      {/* Hero Section */}
      <TransportHero />

      <main className="flex-1 py-12">
        <STContainer>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-64 lg:shrink-0 lg:sticky lg:top-24">
              <TransportFilters />
            </aside>

            {/* Main Content: Grid & Pagination */}
            <section className="flex-1">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-[#716A63]">
                  Showing{" "}
                  <span className="font-semibold text-[#1D1A17]">
                    {paginatedTransports.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-[#1D1A17]">
                    {filteredTransports.length}
                  </span>{" "}
                  results
                </p>
              </div>

              {/* Grid Component */}
              <TransportGrid transports={paginatedTransports} />

              {/* Pagination Component */}
              {totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                  />
                </div>
              )}
            </section>
          </div>
        </STContainer>
      </main>
    </div>
  );
}