import Link from "next/link";

import ListingImage from "@/components/ui/ListingImage";
import Rating from "@/components/ui/Rating";
import type { Transfer } from "@/types/transfer";

type Props = {
  transfer: Transfer;
};

export default function TransferCard({ transfer }: Props) {
  return (
    <Link href={`/search?service=transfers`}>
      <article className="overflow-hidden rounded-xl border bg-muted/20 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="relative h-48 w-full">
          <ListingImage
            src={transfer.image_url}
            alt={transfer.title}
            className="object-cover"
          />
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold">
            {transfer.title}
          </h3>

          <p className="text-sm text-muted-foreground">
            📍 {transfer.from_city} → {transfer.to_city}
          </p>

          <div className="mt-2 text-sm">
            👥 {transfer.seats} Seats
          </div>

          <div className="mt-2">
            <Rating rating={transfer.rating} reviews={transfer.reviews_count} />
          </div>

          <p className="mt-4 text-xl font-bold text-[#C9A96E]">
            {transfer.price} MAD / trip
          </p>
        </div>
      </article>
    </Link>
  );
}
