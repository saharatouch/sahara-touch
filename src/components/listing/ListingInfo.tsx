import Reviews from "./Reviews";
import MapSection from "./MapSection";
import HostCard from "./HostCard";
import Amenities from "./Amenities";

import {
  Bed,
  Bath,
  Users,
  MapPin,
} from "lucide-react";

type ListingInfoProps = {
  city: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  description: string;
};

export default function ListingInfo({
  city,
 bedrooms,
  bathrooms,
  guests,
  description,
}: ListingInfoProps) {
  return (
    <section className="space-y-10">

      <div>

        <div className="flex items-center gap-2 text-[#C9956B]">
          <MapPin size={18} />

          <span className="font-medium">
            {city}
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-bold">
          Luxury stay in {city}
        </h2>

        <div className="mt-5 flex flex-wrap gap-6 text-gray-600">

          <div className="flex items-center gap-2">
            <Bed size={18} />
            <span>{bedrooms} Bedrooms</span>
          </div>

          <div className="flex items-center gap-2">
            <Bath size={18} />
            <span>{bathrooms} Bathrooms</span>
          </div>

          <div className="flex items-center gap-2">
            <Users size={18} />
            <span>{guests} Guests</span>
          </div>

        </div>

      </div>

      <div className="h-px bg-[#ECE7DE]" />

      <div>

        <h3 className="text-2xl font-bold">
          About this stay
        </h3>

        <p className="mt-5 leading-8 text-gray-600">
          {description}
        </p>

      </div>

      <Amenities />

      <HostCard />

      <Reviews />

      <MapSection city={city} />

    </section>
  );
}