import Link from "next/link";
import { ArrowRight } from "lucide-react";

import STContainer from "@/components/shared/STContainer";
import FeaturedCard from "@/components/home/FeaturedCard";

import { getFeaturedApartments } from "@/lib/repositories/apartments";


export default async function Featured() {
  const featured = await getFeaturedApartments();

  if (!featured.length) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] py-4 sm:py-6 md:py-8">
      {/* Background Lights */}
      <div className="absolute left-0 top-0 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-[#C9956B]/10 blur-3xl pointer-events-none" />
      <div className="absolute right-0 bottom-0 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-[#C9956B]/10 blur-3xl pointer-events-none" />

      <STContainer>
        {/* Header Section Centered */}
        <div className="mx-auto mb-4 sm:mb-6 max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-[#E8D0B0]/40 bg-[#F7ECDF]/60 px-3 py-0.5 text-[9px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#C9956B] backdrop-blur-xs">
            Featured Collection
          </span>

          <h2
            className={`mt-2 text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#161616] leading-tight ${"font-sans"}`}
          >
            Luxury Stays Selected For You
          </h2>

          <p className="mx-auto mt-1.5 max-w-xl text-[11px] sm:text-xs md:text-sm leading-relaxed text-[#6B7280]">
            Explore our premium apartments carefully selected for comfort,
            luxury and unforgettable experiences.
          </p>
        </div>

        {/* Dynamic Responsive Grid Layout */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {featured.map((apartment) => (
            <FeaturedCard
              key={apartment.id}
              apartment={apartment}
            />
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-4 sm:mt-6 flex justify-center">
          <Link
            href="/apartments"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#C9956B] px-6 py-2.5 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B88558]"
          >
            <span>Explore All Apartments</span>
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