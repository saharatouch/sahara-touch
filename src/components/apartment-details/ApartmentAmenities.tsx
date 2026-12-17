import {
  BedDouble,
  Bath,
  Users,
  Wifi,
  Car,
  CookingPot,
  Wind,
  Tv,
  WashingMachine,
} from "lucide-react";

type Props = {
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
}: Props) {
  const amenities = [
    {
      icon: <BedDouble size={16} />,
      label: `${bedrooms} Bedroom${bedrooms > 1 ? "s" : ""}`,
      show: bedrooms > 0,
    },
    {
      icon: <Bath size={16} />,
      label: `${bathrooms} Bathroom${bathrooms > 1 ? "s" : ""}`,
      show: bathrooms > 0,
    },
    {
      icon: <Users size={16} />,
      label: `Up to ${guests} Guest${guests > 1 ? "s" : ""}`,
      show: guests > 0,
    },
    { icon: <Wifi size={16} />, label: "High-speed WiFi", show: wifi },
    { icon: <Car size={16} />, label: "Free Private Parking", show: parking },
    { icon: <CookingPot size={16} />, label: "Fully Equipped Kitchen", show: kitchen },
    { icon: <Wind size={16} />, label: "Air Conditioning", show: airConditioning },
    { icon: <Tv size={16} />, label: "Smart TV", show: tv },
    { icon: <WashingMachine size={16} />, label: "Washing Machine", show: washingMachine },
  ];

  const visibleAmenities = amenities.filter((item) => item.show);

  return (
    <section>
      <h2 className="font-serif text-lg font-bold text-[#0F3040] sm:text-2xl">
        What this place offers
      </h2>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-3">
        {visibleAmenities.map((item, index) => (
          <div
            key={index}
            className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#ECE7DE] bg-white p-2.5 shadow-2xs transition hover:border-[#C9956B]/50 sm:rounded-2xl sm:p-3.5"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F8F6F3] text-[#C9956B] sm:h-9 sm:w-9 sm:rounded-xl">
              {item.icon}
            </div>
            <span className="truncate text-[11px] font-semibold text-[#0F3040] sm:text-xs">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}