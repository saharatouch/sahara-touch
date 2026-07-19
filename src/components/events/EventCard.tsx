import ListingCard from "@/components/listing/ListingCard";
import type { Event } from "@/types/event";

type Props = {
  event: Event;
};

export default function EventCard({ event }: Props) {
  return (
    <ListingCard
      item={{
        id: event.id,
        type: "event",
        title: event.title,
        city: event.city,
        description: event.description,
        price: event.price,
        image_url: event.image_url,
        image_url_2: event.image_url_2,
        image_url_3: event.image_url_3,
        image_url_4: event.image_url_4,
        rating: event.rating,
        reviews_count: event.reviews_count,
        href: `/events/${event.id}`,
        meta: {
          left: `👥 ${event.max_guests}`,
          center: `⏳ ${event.duration ?? "-"}`,
        },
      }}
    />
  );
}