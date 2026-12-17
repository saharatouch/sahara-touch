import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import CarsHero from "@/components/cars/CarsHero";
import CarCard from "@/components/cars/CarCard";
import Pagination from "@/components/cars/Pagination";

import { createServerSupabaseClient } from "@/lib/supabase/server";

type CarsPageProps = {
  searchParams: Promise<{
    location?: string;
    date?: string;
    page?: string;
  }>;
};

export default async function CarsPage({ searchParams }: CarsPageProps) {
  const supabase = await createServerSupabaseClient();

  const { location, date, page } = await searchParams;
  void date;
  void page;

  let query = supabase
    .from("listings")
    .select(`
      id,
      title,
      price,
      currency,
      rating,
      reviews_count,
      is_featured,
      address,
      car_details (
        brand,
        model,
        year,
        fuel,
        transmission,
        seats
      ),
      listing_images (
        id,
        image_url,
        is_cover,
        sort_order
      ),
      cities (
        name
      )
    `)
    .eq("type", "car")
    .or("status.eq.approved,is_published.eq.true");

  if (location && location.trim() !== "") {
    query = query.ilike("cities.name", `%${location.trim()}%`);
  }

  const { data: rawCars, error } = await query.order("created_at", { ascending: false });

  if (error) {
    console.error("❌ Error fetching cars:", error.message);
  }

  const cars = (rawCars || []).map((item: any) => {
    const details = Array.isArray(item.car_details)
      ? item.car_details[0] || {}
      : item.car_details || {};

    const cityObj = Array.isArray(item.cities)
      ? item.cities[0] || {}
      : item.cities || {};

    const rawImages = Array.isArray(item.listing_images) ? item.listing_images : [];
    const sortedImages = [...rawImages]
      .sort((a: any, b: any) => {
        if (a.is_cover) return -1;
        if (b.is_cover) return 1;
        return (a.sort_order ?? 0) - (b.sort_order ?? 0);
      })
      .map((img: any) => img.image_url)
      .filter((url: string) => typeof url === "string" && url.trim() !== "");

    return {
      id: item.id,
      name: item.title || "بدون عنوان",
      price_per_day: item.price ?? 0,
      rating: Number(item.rating || 5.0),
      reviews_count: item.reviews_count || 0,
      year: details?.year || "N/A",
      seats: details?.seats || 5,
      transmission: details?.transmission || "Automatic",
      fuel_type: details?.fuel || "Diesel",
      brand: details?.brand || "",
      model: details?.model || "",
      images: sortedImages.length > 0 ? sortedImages : ["/images/car-placeholder.jpg"],
      cityName: cityObj?.name || "Laayoune",
    };
  });

  const filteredCars =
    location && location.trim() !== ""
      ? cars.filter((car: any) =>
          String(car.cityName || "")
            .toLowerCase()
            .includes(location.trim().toLowerCase())
        )
      : cars;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF8F5]">
        <CarsHero />

        <section className="py-5 sm:py-9 lg:py-12">
          <STContainer>
            <div className="space-y-4 sm:space-y-7">
              {/* Header */}
              <div className="flex flex-col gap-2.5 border-b border-[#ECE7DE] pb-4 sm:flex-row sm:items-end sm:justify-between sm:pb-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9956B] sm:text-[11px] sm:tracking-[0.22em]">
                    Sahara Touch Fleet
                  </p>

                  <h1 className="mt-1 font-serif text-xl font-semibold tracking-tight text-[#1D1A17] sm:text-3xl lg:text-4xl">
                    {location
                      ? `Available cars in ${filteredCars[0]?.cityName || location}`
                      : "Rent a car in Laayoune"}
                  </h1>

                  <p className="mt-1.5 max-w-2xl text-xs leading-5 text-[#716A63] sm:mt-2 sm:text-[15px] sm:leading-6">
                    {location
                      ? `Found ${filteredCars.length} premium vehicles available for your dates in ${filteredCars[0]?.cityName || location}.`
                      : "Discover comfortable and reliable vehicles for your stay, business trips, and journeys across Southern Morocco."}
                  </p>
                </div>

                {filteredCars.length > 0 && (
                  <div className="self-start rounded-full border border-[#ECE7DE] bg-white px-3 py-1 text-[11px] font-medium text-[#716A63] shadow-2xs sm:self-auto sm:px-4 sm:py-2 sm:text-xs">
                    {filteredCars.length} {filteredCars.length === 1 ? "vehicle" : "vehicles"}
                  </div>
                )}
              </div>

              {/* Results */}
              {filteredCars.length === 0 ? (
                <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#DED7CE] bg-white px-5 py-10 text-center shadow-2xs sm:min-h-[350px] sm:rounded-3xl sm:px-6 sm:py-14">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5EFE8] text-2xl sm:mb-6 sm:h-16 sm:w-16 sm:text-3xl">
                    🚗
                  </div>

                  <h2 className="font-serif text-lg font-semibold text-[#1D1A17] sm:text-xl">
                    {location
                      ? `No vehicles found in "${location}"`
                      : "No vehicles available yet"}
                  </h2>

                  <p className="mt-1.5 max-w-md text-xs leading-5 text-[#716A63] sm:mt-2 sm:text-sm sm:leading-6">
                    {location
                      ? `We couldn't find any cars matching your search in ${location}. Try adjusting your search or checking other nearby locations.`
                      : "We are currently adding vehicles to our fleet. Check back soon for new cars available in Laayoune and Southern Morocco."}
                  </p>

                  {location && (
                    <a
                      href="/cars"
                      className="mt-5 text-xs font-semibold text-[#C9956B] hover:text-[#B8865E] sm:mt-6 sm:text-sm"
                    >
                      View all available vehicles →
                    </a>
                  )}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredCars.map((car: any) => (
                      <CarCard key={car.id} car={car} />
                    ))}
                  </div>

                  <div className="flex justify-center pt-6 sm:pt-10">
                    <Pagination />
                  </div>
                </>
              )}
            </div>
          </STContainer>
        </section>
      </main>
    </>
  );
}