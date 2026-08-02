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
    <section className="relative overflow-hidden bg-[#FAF8F5] py-28">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-[#C9956B]/5 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#C9956B]/5 blur-3xl" />

      <STContainer>
        <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex rounded-full border border-[#E8D6C2] bg-[#F7EFE5] px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C9956B]">
              Featured Collection
            </span>

            <h2 className="mt-6 text-4xl font-bold lg:text-5xl">
              Luxury Stays
              <br />
              Selected For You
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-500">
              Explore our premium apartments carefully selected for comfort,
              luxury and unforgettable experiences.
            </p>
          </div>

          <Link
            href="/apartments"
            className="group inline-flex items-center gap-3 rounded-full border border-[#E7DED3] bg-white px-7 py-3 font-semibold transition hover:border-[#C9956B] hover:shadow-lg"
          >
            View All Properties

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((apartment) => (
            <FeaturedCard
              key={apartment.id}
              apartment={apartment}
            />
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Link
            href="/apartments"
            className="group inline-flex items-center gap-3 rounded-full bg-[#C9956B] px-10 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#B88558]"
          >
            Explore All Apartments

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </STContainer>
    </section>
  );
}