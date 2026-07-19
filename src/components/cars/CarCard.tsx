import Link from "next/link";

import ListingImage from "@/components/ui/ListingImage";
import type { Car } from "@/types/car";

type Props = {
  car: Car;
};

export default function CarCard({ car }: Props) {
  return (
    <Link href={`/cars/${car.id}`}>
      <article className="overflow-hidden rounded-xl border bg-muted/20 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="relative h-48 w-full">
          <ListingImage
            src={car.image_url}
            alt={car.name}
            className="object-cover"
          />
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold">
            {car.name}
          </h3>

          <p className="text-sm text-muted-foreground">
            📍 {car.city}
          </p>

          <div className="mt-2 flex gap-4 text-sm">
            <span>👥 {car.seats}</span>
            <span>⚙ {car.transmission}</span>
            <span>⛽ {car.fuel}</span>
          </div>

          <p className="mt-4 text-xl font-bold text-[#C9A96E]">
            {car.price} MAD / day
          </p>
        </div>
      </article>
    </Link>
  );
}
