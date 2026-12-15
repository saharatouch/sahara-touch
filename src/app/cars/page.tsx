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

  // إعداد الـ Query بدون !inner لضمان جلب السيارات حتى لو كانت البيانات الإضافية فارغة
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
    .or("status.eq.approved,is_published.eq.true"); // ضمان جلب المقبولة أو المنشورة

  // تطبيق فلتر المدينة بشكل آمن
  if (location && location.trim() !== "") {
    query = query.ilike("cities.name", `%${location.trim()}%`);
  }

  const { data: rawCars, error } = await query.order("created_at", { ascending: false });

  if (error) {
    console.error("❌ Error fetching cars:", error.message);
  }

  // تنظيف وتنسيق البيانات للـ UI
  const cars = (rawCars || []).map((item: any) => {
    // معالجة car_details بأمان سواء كانت Array أو Object
    const details = Array.isArray(item.car_details)
      ? item.car_details[0] || {}
      : item.car_details || {};

    // معالجة ورص الصور مع احترام الغلاف والـ sort_order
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
      cityName: item.cities?.name || "Laayoune",
    };
  });

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF8F5]">
        <CarsHero />

        <section className="py-8 sm:py-10 lg:py-14">
          <STContainer>
            <div className="space-y-6 sm:space-y-8">
              {/* Header */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#ECE7DE] pb-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9956B]">
                    Sahara Touch Fleet
                  </p>

                  <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#1D1A17] sm:text-3xl lg:text-4xl">
                    {location ? `Available cars in ${cars[0]?.cityName || location}` : "Rent a car in Laayoune"}
                  </h1>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#716A63] sm:text-[15px]">
                    {location 
                      ? `Found ${cars.length} premium vehicles available for your dates in ${cars[0]?.cityName || location}.`
                      : "Discover comfortable and reliable vehicles for your stay, business trips, and journeys across Southern Morocco."
                    }
                  </p>
                </div>

                {cars.length > 0 && (
                  <div className="shrink-0 rounded-full border border-[#ECE7DE] bg-white px-4 py-2 text-xs font-medium text-[#716A63] shadow-sm">
                    {cars.length} {cars.length === 1 ? "vehicle" : "vehicles"}
                  </div>
                )}
              </div>

              {/* Results */}
              {cars.length === 0 ? (
                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#DED7CE] bg-white px-6 py-14 text-center shadow-[0_10px_35px_rgba(29,26,23,0.04)]">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5EFE8] text-3xl">
                    🚗
                  </div>

                  <h2 className="font-serif text-xl font-semibold text-[#1D1A17]">
                    {location 
                      ? `No vehicles found in "${location}"`
                      : "No vehicles available yet"
                    }
                  </h2>

                  <p className="mt-2 max-w-md text-sm leading-6 text-[#716A63]">
                    {location
                      ? `We couldn't find any cars matching your search in ${location}. Try adjusting your search or checking other nearby locations.`
                      : "We are currently adding vehicles to our fleet. Check back soon for new cars available in Laayoune and Southern Morocco."
                    }
                  </p>
                  
                  {location && (
                    <a href="/cars" className="mt-6 text-sm font-semibold text-[#C9956B] hover:text-[#B8865E]">
                      View all available vehicles →
                    </a>
                  )}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {cars.map((car: any) => (
                      <CarCard key={car.id} car={car} />
                    ))}
                  </div>

                  <div className="flex justify-center pt-8 sm:pt-10">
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