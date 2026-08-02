"use client";

import {
  Wifi,
  Car,
  Snowflake,
  Tv,
  CookingPot,
  ShieldCheck,
  BedDouble,
  Bath,
  Users,
  WashingMachine,
} from "lucide-react";

type ApartmentAmenitiesProps = {
  bedrooms: number;
  bathrooms: number;
  guests: number;
  wifi: boolean;
  parking: boolean;
  kitchen: boolean;
  airConditioning: boolean;
  tv: boolean;
  washingMachine: boolean;
};

export default function ApartmentAmenities({
  bedrooms,
  bathrooms,
  guests,
  wifi,
  parking,
  kitchen,
  airConditioning,
  tv,
  washingMachine,
}: ApartmentAmenitiesProps) {
  const amenities = [
    wifi && {
      icon: BedDouble,
      title: `${bedrooms} Bedrooms`,
      description: "Premium king-size beds",
    },
    parking && {
      icon: Bath,
      title: `${bathrooms} Bathrooms`,
      description: "Luxury amenities included",
    },
    {
      icon: Users,
      title: `${guests} Guests`,
      description: "Comfortable accommodation",
    },
    {
      icon: Wifi,
      title: "Fast WiFi",
      description: "High-speed internet",
    },
    {
      icon: Car,
      title: "Private Parking",
      description: "Secure parking available",
    },
    airConditioning && {
      icon: Snowflake,
      title: "Air Conditioning",
      description: "Cooling & heating",
    },
    tv && {
      icon: Tv,
      title: "Smart TV",
      description: "Netflix & streaming",
    },
    kitchen && {
      icon: CookingPot,
      title: "Full Kitchen",
      description: "Modern equipment",
    },
    washingMachine && {
      icon: WashingMachine,
      title: "Washing machine",
      description: "Laundry essentials for longer stays",
    },
    {
      icon: ShieldCheck,
      title: "Verified Stay",
      description: "Trusted by Sahara Touch",
    },
  ].filter(Boolean) as Array<{
    icon: typeof Wifi;
    title: string;
    description: string;
  }>;

  return (
    <section className="mt-12">

      <h2
        className="
        mb-8
        text-3xl
        font-bold
        tracking-tight
        text-[#181818]
      "
      >
        What this place offers
      </h2>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        {amenities.map((item, index) => {

          const Icon = item.icon;

          return (

            <div
              key={index}
              className="
              group
              rounded-[26px]
              border
              border-[#ECE7DE]
              bg-white
              p-6
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#C9956B]
              hover:shadow-xl
            "
            >

              <div
                className="
                mb-5
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-[#F8F6F3]
                transition
                group-hover:bg-[#C9956B]
              "
              >

                <Icon
                  size={24}
                  className="
                  text-[#C9956B]
                  transition
                  group-hover:text-white
                "
                />

              </div>

              <h3
                className="
                text-lg
                font-semibold
                text-[#181818]
              "
              >
                {item.title}
              </h3>

              <p
                className="
                mt-2
                text-sm
                leading-6
                text-gray-500
              "
              >
                {item.description}
              </p>

            </div>

          );
        })}

      </div>

    </section>
  );
}
