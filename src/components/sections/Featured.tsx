import Link from "next/link";
import { ArrowRight } from "lucide-react";

import STContainer from "@/components/shared/STContainer";
import FeaturedCard from "@/components/home/FeaturedCard";
import {
  getApartments,
  getFeaturedApartments,
} from "@/lib/repositories/apartments";
import { createClient } from "@/lib/supabase/server";
import type { Apartment } from "@/types/apartment";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function extractFirstImage(rawImages: any, fallback: string): string {
  if (Array.isArray(rawImages) && rawImages.length > 0) {
    const cover = rawImages.find((img: any) => img?.is_cover || img?.isCover);
    const target = cover || rawImages[0];
    if (typeof target === "string" && target.trim()) return target;
    if (target?.image_url) return target.image_url;
    if (target?.url) return target.url;
    if (target?.src) return target.src;
  }
  return fallback;
}

function mapCarToCardItem(car: any): Apartment & { href?: string; unitLabel?: string } {
  const carImage =
    extractFirstImage(car?.images, "") ||
    car?.image_url ||
    "/images/categories/cars/hero.jpg";

  return {
    id: car.id,
    slug: `${car.id}`,
    title: car.name || car.title || "Car Rental",
    city: car.cityName || car.city || car.location || "Morocco",
    address:
      car.brand || car.category
        ? `${car.brand || car.category}${car.transmission ? ` • ${car.transmission}` : ""}`
        : undefined,
    description: car.description || "",
    image_url: carImage,
    images: Array.isArray(car.images) ? car.images : [carImage],
    price: Number(car.price_per_day ?? car.price ?? 0),
    currency: car.currency || "MAD",
    rating: Number(car.rating ?? 0),
    bedrooms: Number(car.seats ?? 5),
    bathrooms: 1,
    guests: Number(car.seats ?? 5),
    is_featured: Boolean(car.is_featured),
    // خصائص إضافية للاستعمال في الروابط أو الوحدة عند الحاجة
    href: `/cars/${car.id}`,
    unitLabel: "day",
  } as any;
}

function interleaveMixed(stays: any[], cars: any[]): any[] {
  const mixed: any[] = [];
  const maxLength = Math.max(stays.length, cars.length);

  for (let i = 0; i < maxLength; i++) {
    if (i < stays.length) mixed.push(stays[i]);
    if (i < cars.length) mixed.push(cars[i]);
  }

  return mixed;
}

export default async function Featured() {
  const supabase = await createClient();

  const [featuredStaysRes, allStaysRes, carsRes] = await Promise.allSettled([
    getFeaturedApartments(),
    getApartments(),
    supabase
      .from("cars")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(12),
  ]);

  const featuredStays =
    featuredStaysRes.status === "fulfilled" &&
    Array.isArray(featuredStaysRes.value) &&
    featuredStaysRes.value.length > 0
      ? featuredStaysRes.value
      : allStaysRes.status === "fulfilled" && Array.isArray(allStaysRes.value)
      ? allStaysRes.value
      : [];

  const rawCars =
    carsRes.status === "fulfilled" && Array.isArray(carsRes.value?.data)
      ? carsRes.value.data
      : [];

  const mappedStays = featuredStays
    .filter((apt: any) => apt && (apt.id || apt.slug))
    .map((apt: any) => {
      const img =
        apt.image_url ||
        extractFirstImage(apt.images || apt.listing_images, "/images/placeholder.jpg");
      return {
        ...apt,
        image_url: img,
        href: `/apartments/${apt.slug || apt.id}`,
        unitLabel: "night",
      };
    });

  const mappedCars = rawCars
    .filter((car: any) => car && car.id)
    .map(mapCarToCardItem);

  const mixedListings = interleaveMixed(mappedStays, mappedCars).slice(0, 6);

  if (!mixedListings.length) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] py-4 sm:py-6 md:py-8">
      {/* Background Lights */}
      <div className="pointer-events-none absolute left-0 top-0 h-48 w-48 rounded-full bg-[#C9956B]/10 blur-3xl sm:h-64 sm:w-64" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#C9956B]/10 blur-3xl sm:h-72 sm:w-72" />

      <STContainer>
        {/* Header Section Centered */}
        <div className="mx-auto mb-4 max-w-2xl text-center sm:mb-6">
          <span className="inline-flex rounded-full border border-[#E8D0B0]/40 bg-[#F7ECDF]/60 px-3 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C9956B] backdrop-blur-xs sm:text-xs">
            Featured Collection
          </span>

          <h2 className="mt-2 font-sans text-xl font-extrabold leading-tight tracking-tight text-[#161616] sm:text-3xl lg:text-4xl">
            Stays &amp; Cars Selected For You
          </h2>

          <p className="mx-auto mt-1.5 max-w-xl text-[11px] leading-relaxed text-[#6B7280] sm:text-xs md:text-sm">
            Explore real stays and cars carefully selected from our live listings.
          </p>
        </div>

        {/* Dynamic Responsive Grid Layout */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {mixedListings.map((item: any) => (
            <FeaturedCard
              key={`${item.href || item.slug || item.id}`}
              apartment={item}
            />
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-4 flex justify-center sm:mt-6">
          <Link
            href="/apartments"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C9956B] px-6 py-2.5 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B88558] sm:w-auto"
          >
            <span>Explore All Listings</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </STContainer>
    </section>
  );
}