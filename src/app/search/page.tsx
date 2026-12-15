import Navbar from "@/components/navigation/Navbar";
import SearchBar from "@/components/search/SearchBar";
import STContainer from "@/components/shared/STContainer";

import ApartmentGrid from "@/components/apartments/ApartmentGrid";
import CarGrid from "@/components/cars/CarGrid";
import CampCard from "@/components/camps/CampCard";
import EventCard from "@/components/events/EventCard";
import TourGrid from "@/components/tours/TourGrid";
import TransferGrid from "@/components/transfers/TransferGrid";
import SearchResults from "@/components/search/SearchResults";
import { Compass, SearchX } from "lucide-react";

import { getApartments } from "@/lib/repositories/apartments";
import { getCars } from "@/lib/cars";
import { getCamps } from "@/lib/camps";
import { getEvents } from "@/lib/events";
import { getTours } from "@/lib/tours";
import { getTransfers } from "@/lib/transfers";

import {
  DEFAULT_SEARCH_SERVICE,
  SEARCH_SERVICES,
  getServiceLabel,
  type SearchService,
} from "@/lib/search";

type SearchPageProps = {
  searchParams: Promise<{
    destination?: string;
    service?: string;
  }>;
};

function parseService(service?: string): SearchService {
  const match = SEARCH_SERVICES.find(
    (item) => item.value === service
  );

  return match?.value ?? DEFAULT_SEARCH_SERVICE;
}

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const params = await searchParams;

  const destination = params.destination ?? "";
  const service = parseService(params.service);

  const hasQuery = Boolean(destination || params.service);

  let content: React.ReactNode = null;
  let total = 0;

  switch (service) {
    case "apartments": {
      const apartments = await getApartments();
      total = apartments.length;
      content = <ApartmentGrid apartments={apartments} />;
      break;
    }

    case "cars": {
      const cars = await getCars(destination);
      total = cars.length;
      content = <CarGrid cars={cars} />;
      break;
    }

    case "camps": {
      const camps = await getCamps(destination);
      total = camps.length;
      content =
        camps.length === 0 ? null : (
          <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {camps.map((camp) => (
              <CampCard key={camp.id} camp={camp} />
            ))}
          </div>
        );
      break;
    }

    case "events": {
      const events = await getEvents(destination);
      total = events.length;
      content =
        events.length === 0 ? null : (
          <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        );
      break;
    }

    case "tours": {
      const tours = await getTours(destination);
      total = tours.length;
      content = <TourGrid tours={tours} />;
      break;
    }

    case "transfers": {
      const transfers = await getTransfers(destination);
      total = transfers.length;
      content = <TransferGrid transfers={transfers} />;
      break;
    }

    default:
      content = null;
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF8F5]">
        {/* Modern Light Hero Banner with Fixed Z-Index & Overflow */}
        <section className="relative z-20 bg-gradient-to-b from-[#F7F3ED] via-[#F4EEE6] to-[#FAF8F5] py-16 sm:py-24 lg:py-28 text-[#161616] border-b border-[#ECE7DE]">
          {/* Isolated background wrapper to prevent clipping the dropdown */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute left-1/2 -top-24 -translate-x-1/2 h-96 w-[600px] rounded-full bg-[#C9956B]/15 blur-3xl" />
            <div className="absolute right-10 top-1/3 h-72 w-72 rounded-full bg-[#E5D7C5]/40 blur-2xl" />
          </div>

          <STContainer>
            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <span className="inline-flex rounded-full border border-[#C9956B]/30 bg-[#C9956B]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#A87248]">
                Sahara Touch Search
              </span>

              <h1 className="mt-4 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-[#111111]">
                Find Your Next Experience
              </h1>

              <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Discover luxury stays, premium cars, desert camps, and tours across Southern Morocco.
              </p>
            </div>

            {/* Search Bar Container with high z-index */}
            <div className="relative z-30 mt-8 sm:mt-12 max-w-5xl mx-auto drop-shadow-xl">
              <SearchBar
                key={`${destination}-${service}`}
                defaultDestination={destination}
                defaultService={service}
              />
            </div>
          </STContainer>
        </section>

        {/* Results Section with lower z-index */}
        <section className="relative z-10 py-10 sm:py-16">
          <STContainer>
            <div className="mx-auto max-w-7xl">
              {hasQuery ? (
                <div className="space-y-6">
                  {/* Results Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECE6DE] pb-5">
                    <div>
                      <h2 className="text-xl sm:text-3xl font-bold text-[#161616]">
                        {getServiceLabel(service)}
                        {destination ? (
                          <span className="text-[#C9956B]"> in {destination}</span>
                        ) : (
                          ""
                        )}
                      </h2>
                    </div>

                    <SearchResults total={total} query={destination} />
                  </div>

                  {/* Results Content or Empty State */}
                  {total > 0 && content ? (
                    content
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#ECE6DE] bg-white p-10 sm:p-16 text-center my-8">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F3ED] text-[#C9956B]">
                        <SearchX size={28} />
                      </div>
                      <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#161616]">
                        No {getServiceLabel(service).toLowerCase()} found
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-gray-500 max-w-md">
                        We couldn't find any listings matching your search. Try searching for a different destination or service.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                /* Start Search State */
                <div className="flex flex-col items-center justify-center rounded-3xl border border-[#ECE6DE] bg-white p-10 sm:p-20 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F3ED] text-[#C9956B]">
                    <Compass size={28} />
                  </div>
                  <h2 className="mt-5 text-xl sm:text-2xl font-bold text-[#161616]">
                    Start Exploring Southern Morocco
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-gray-500 max-w-md">
                    Choose a destination or select a service from the search bar above to begin your journey.
                  </p>
                </div>
              )}
            </div>
          </STContainer>
        </section>
      </main>
    </>
  );
}