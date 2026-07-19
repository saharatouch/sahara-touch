import ListingCard from "@/components/listing/ListingCard";
import type { Camp } from "@/types/camp";

type Props = {
  camp: Camp;
};

export default function CampCard({ camp }: Props) {
  return (
    <ListingCard
      item={{
        id: camp.id,
        type: "camp",
        title: camp.title,
        city: camp.city,
        description: camp.description,
        price: camp.price,
        image_url: camp.image_url,
        image_url_2: camp.image_url_2,
        image_url_3: camp.image_url_3,
        image_url_4: camp.image_url_4,
        rating: camp.rating,
        reviews_count: camp.reviews_count,
        href: `/camps/${camp.id}`,
        meta: {
          left: `👥 ${camp.capacity}`,
          center: camp.breakfast ? "🥐 Breakfast" : "",
          right: camp.dinner ? "🍽 Dinner" : "",
        },
      }}
    />
  );
}