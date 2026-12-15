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
      icon: <BedDouble size={22} />,
      label: `${bedrooms} Bedroom${bedrooms > 1 ? "s" : ""}`,
      show: bedrooms > 0,
    },
    {
      icon: <Bath size={22} />,
      label: `${bathrooms} Bathroom${bathrooms > 1 ? "s" : ""}`,
      show: bathrooms > 0,
    },
    {
      icon: <Users size={22} />,
      label: `Up to ${guests} Guest${guests > 1 ? "s" : ""}`,
      show: guests > 0,
    },
    { icon: <Wifi size={22} />, label: "High-speed WiFi", show: wifi },
    { icon: <Car size={22} />, label: "Free Private Parking", show: parking },
    { icon: <CookingPot size={22} />, label: "Fully Equipped Kitchen", show: kitchen },
    { icon: <Wind size={22} />, label: "Air Conditioning", show: airConditioning },
    { icon: <Tv size={22} />, label: "Smart TV", show: tv },
    { icon: <WashingMachine size={22} />, label: "Washing Machine", show: washingMachine },
  ];

  const visibleAmenities = amenities.filter((item) => item.show);

  return (
    <section>
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040]">
        What this place offers
      </h2>

      <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
        {visibleAmenities.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3.5 rounded-2xl border border-[#ECE7DE] bg-white p-4 shadow-sm transition hover:border-[#C9956B]/50 hover:shadow-md"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#F8F6F3] text-[#C9956B]">
              {item.icon}
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#0F3040]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}