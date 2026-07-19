import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import EventCard from "@/components/events/EventCard";

import { getEvents } from "@/lib/events";

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>
          <div className="mb-10">

            <h1 className="text-4xl font-bold">
              Events
            </h1>

            <p className="mt-3 text-gray-600">
              Discover the best Saharan events and activities.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
              />
            ))}
          </div>

        </STContainer>
      </main>
    </>
  );
}