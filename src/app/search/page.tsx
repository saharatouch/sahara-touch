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

import { getApartments } from "@/lib/apartments";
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
      const apartments = await getApartments(destination);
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
        camps.length === 0 ? (
          <p className="mt-6 text-muted-foreground">No camps found.</p>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        events.length === 0 ? (
          <p className="mt-6 text-muted-foreground">No events found.</p>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
      content = (
        <p className="mt-6 text-muted-foreground">No results.</p>
      );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#FBF7F2] to-white">
        <STContainer className="py-10 sm:py-14">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 text-center">
              <h1 className="text-4xl font-bold">
                Search Sahara Touch
              </h1>

              <p className="mt-3 text-muted-foreground">
                Find apartments, cars, airport transfers and tours
                across Southern Morocco.
              </p>
            </div>

            <SearchBar
              key={`${destination}-${service}`}
              defaultDestination={destination}
              defaultService={service}
            />

            <section className="mt-10 rounded-2xl border bg-white p-6 shadow-sm">
              {hasQuery ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-2xl font-semibold">
                      Results for {getServiceLabel(service)}
                      {destination ? ` in ${destination}` : ""}
                    </h2>
                    <SearchResults total={total} query={destination} />
                  </div>

                  {content}
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold">
                    Start your search
                  </h2>

                  <p className="mt-2 text-muted-foreground">
                    Choose a destination and a service to begin.
                  </p>
                </>
              )}
            </section>
          </div>
        </STContainer>
      </main>
    </>
  );
}