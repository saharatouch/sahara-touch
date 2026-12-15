import { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import EventHero from "@/components/events/EventHero";
import EventFilters from "@/components/events/EventFilters";
import EventGrid, { EventItem } from "@/components/events/EventGrid";
import { getEventsListings } from "@/lib/repositories/events";

export const metadata: Metadata = {
  title: "Events & Festivals | Sahara Touch",
  description: "Discover exclusive Saharan events, music festivals, and sports rallies across Southern Morocco.",
};

export const revalidate = 60; // Refresh data every 60s

export default async function EventsPage() {
  const dbEvents = await getEventsListings();

  // تحويل ListingItem إلى الشكل الذي يتوقعه EventGrid (EventItem)
  const events: EventItem[] = dbEvents.map((item) => {
    const details = item.details || {};
    
    // تنسيق التاريخ من event_date إذا توفرت
    let dateStr = "Upcoming";
    if (details.event_date) {
      const d = new Date(details.event_date);
      dateStr = d.toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase();
    }

    return {
      id: item.id,
      title: item.title,
      category: details.organizer || "Special Event",
      image: item.image_url || "/images/categories/events/festival.jpg",
      date: dateStr,
      location: item.city || "Sahara Region",
      price: item.price,
    };
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <Navbar />

      {/* Hero Header */}
      <EventHero />

      {/* Main Content Grid */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <EventFilters />
        <EventGrid events={events} />
      </main>
    </div>
  );
}