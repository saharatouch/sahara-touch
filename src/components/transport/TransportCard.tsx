import ListingCard from "@/components/listing/ListingCard";
import type { Transport } from "@/types/transport";

type Props = {
  transport: Transport;
};

export default function TransportCard({ transport }: Props) {
  return (
    <ListingCard
      item={{
        id: transport.id,
        type: "transport",
        title: transport.title,
        city: transport.city,
        description: transport.description,
        price: transport.price,
        image_url: transport.image_url,
        image_url_2: transport.image_url_2,
        image_url_3: transport.image_url_3,
        image_url_4: transport.image_url_4,
        rating: transport.rating,
        reviews_count: transport.reviews_count,
        href: `/transport/${transport.id}`,
        meta: {
          left: `🚐 ${transport.vehicle_type}`,
          center: `👥 ${transport.seats} Seats`,
        },
      }}
    />
  );
}