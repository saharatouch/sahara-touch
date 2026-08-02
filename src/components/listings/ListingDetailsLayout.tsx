import { ReactNode } from "react";
import { MapPin, Star } from "lucide-react";

type ListingDetailsLayoutProps = {
  title: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  gallery: ReactNode;
  children: ReactNode;
  bookingCard: ReactNode;
};

export default function ListingDetailsLayout({
  title,
  location,
  rating,
  reviews,
  price,
  gallery,
  children,
  bookingCard,
}: ListingDetailsLayoutProps) {
  return (
    <div className="space-y-10">

      {gallery}

      <div className="grid gap-12 lg:grid-cols-[2fr_420px]">

        <div>

          <div className="flex flex-wrap items-center gap-6">

            <div className="flex items-center gap-2 text-gray-500">
              <MapPin className="h-5 w-5" />
              <span>{location}</span>
            </div>

            <div className="flex items-center gap-2">

              <Star className="h-5 w-5 fill-[#C9956B] text-[#C9956B]" />

              <span className="font-semibold">
                {rating}
              </span>

              <span className="text-gray-500">
                ({reviews} reviews)
              </span>

            </div>

          </div>

          <h1 className="mt-5 text-5xl font-bold leading-tight">

            {title}

          </h1>

          <div className="mt-10">

            {children}

          </div>

        </div>

        <aside className="sticky top-28 h-fit">

          <div className="mb-6">

            <span className="text-sm text-gray-500">
              Starting from
            </span>

            <h2 className="text-5xl font-bold text-[#C9956B]">

              {price}

              <span className="ml-2 text-lg text-gray-500">
                MAD
              </span>

            </h2>

          </div>

          {bookingCard}

        </aside>

      </div>

    </div>
  );
}