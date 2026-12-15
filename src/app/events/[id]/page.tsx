import { notFound } from "next/navigation";
import { getEventById } from "@/lib/repositories/events";
import EventHeader from "@/components/events-details/eventHeader";
import EventGallery from "@/components/events-details/eventGallery";
import EventDescription from "@/components/events-details/eventDescription";
import EventSchedule from "@/components/events-details/eventSchedule";
import EventAmenities from "@/components/events-details/eventAmenities";
import EventHost from "@/components/events-details/eventHost";
import EventMap from "@/components/events-details/eventMap";
import EventReviews from "@/components/events-details/eventReviews";
import SimilarEvents from "@/components/events-details/Similarevents";
import BookingCard from "@/components/booking/BookingCard";

interface PageProps {
  params: Promise<{ id: string }>;
}

function extractValidImageUrls(rawImages: unknown): string[] {
  if (!Array.isArray(rawImages)) return [];

  return rawImages
    .map((item) => {
      if (typeof item === "string") {
        const trimmed = item.trim();
        return trimmed.length > 0 ? trimmed : null;
      }

      if (item && typeof item === "object") {
        const record = item as Record<string, unknown>;
        for (const key of ["url", "src", "image_url", "publicUrl"]) {
          const value = record[key];
          if (typeof value === "string" && value.trim().length > 0) {
            return value.trim();
          }
        }
      }

      return null;
    })
    .filter((src): src is string => Boolean(src));
}

export default async function EventDetailPage({ params }: PageProps) {
  const { id } = await params;

  const event = await getEventById(id);

  if (!event) {
    notFound();
  }

  const eventDetails = (event as any).event_details || (event as any).eventDetails || {};
  const cleanImages = extractValidImageUrls(event.images);

  return (
    <main className="min-h-screen bg-[#F8F6F3] py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <EventHeader
          title={event.title}
          location={event.cityName || event.location || "Laâyoune"}
          date={eventDetails.date || eventDetails.start_date || "Date non spécifiée"}
          category={event.category || "Culture & Événement"}
          rating={event.rating}
          reviewsCount={event.reviewsCount}
        />

        <EventGallery
          images={cleanImages}
          title={event.title}
        />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <EventDescription
              description={event.description || eventDetails.description}
              highlights={eventDetails.highlights || []}
            />

            <EventAmenities
              venueType={eventDetails.venue_type || eventDetails.venueType}
              organizer={eventDetails.organizer}
              targetAudience={eventDetails.target_audience || eventDetails.targetAudience}
              features={eventDetails.features || []}
            />

            <EventSchedule schedule={eventDetails.schedule || []} />

            <EventHost organizer={eventDetails.organizer} />

            <EventMap location={event.cityName || event.location} />

            <EventReviews
              rating={event.rating}
              reviewsCount={event.reviewsCount}
            />
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BookingCard
                listingId={event.id}
                partnerId={event.owner_id || (event as any).partner_id}
                price={event.price}
                unit="/ticket"
                maxGuests={10}
              />
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-[#ECE7DE] pt-12">
          <SimilarEvents />
        </div>
      </div>
    </main>
  );
}