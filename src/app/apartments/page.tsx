import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";

import ApartmentsHero from "@/components/apartments/ApartmentsHero";
import StayFilters from "@/components/apartments/StayFilters";
import ApartmentCard from "@/components/apartments/ApartmentCard";
import Pagination from "@/components/apartments/Pagination";

import { getApartments } from "@/lib/apartments";

export default async function ApartmentsPage() {
  const apartments = await getApartments();

  return (
    <>
      <Navbar />
 

      <main className="min-h-screen bg-[#F8F6F3]">

       

        <ApartmentsHero />

        <StayFilters />

        

        {/* Results */}

        <section className="py-16">

          <STContainer>

            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              <div>

                <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#C9956B]">
                  Premium Collection
                </span>

                <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#181818]">
                  {apartments.length} Luxury Stays
                </h2>

                <p className="mt-3 max-w-2xl text-lg text-[#6B7280]">
                  Hand-picked apartments, boutique hotels and authentic desert
                  accommodations carefully selected by Sahara Touch.
                </p>

              </div>

              <select
                className="
                  rounded-2xl
                  border
                  border-[#ECE7DE]
                  bg-white
                  px-6
                  py-3
                  font-medium
                  shadow-sm
                  outline-none
                  transition
                  hover:border-[#C9956B]
                  focus:border-[#C9956B]
                "
              >
                <option>Recommended</option>
                <option>Lowest Price</option>
                <option>Highest Price</option>
                <option>Top Rated</option>
                <option>Newest</option>
              </select>

            </div>

            {/* Cards */}

            <div
              className="
                grid
                gap-10
                md:grid-cols-2
                xl:grid-cols-3
              "
            >

              {apartments.map((apartment) => (

                <ApartmentCard
                  key={apartment.id}
                  apartment={apartment}
                />

              ))}

            </div>

            {/* Pagination */}

            <div className="mt-20">

              <Pagination />

            </div>

          </STContainer>

        </section>

      </main>
    </>
  );
}