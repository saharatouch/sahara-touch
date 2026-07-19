import {
  Wifi,
  Car,
  CookingPot,
  Tv,
  Snowflake,
  WashingMachine,
} from "lucide-react";

type Props = {
  wifi: boolean;
  parking: boolean;
  kitchen: boolean;
  airConditioning: boolean;
  tv: boolean;
  washingMachine: boolean;
};

export default function Amenities({
  wifi,
  parking,
  kitchen,
  airConditioning,
  tv,
  washingMachine,
}: Props) {
  const items = [
    { show: wifi, icon: Wifi, label: "WiFi" },
    { show: parking, icon: Car, label: "Parking" },
    { show: kitchen, icon: CookingPot, label: "Kitchen" },
    { show: airConditioning, icon: Snowflake, label: "Air Conditioning" },
    { show: tv, icon: Tv, label: "TV" },
    { show: washingMachine, icon: WashingMachine, label: "Washing Machine" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items
        .filter((item) => item.show)
        .map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 rounded-xl border bg-white p-4"
          >
            <item.icon className="h-5 w-5 text-[#C9A96E]" />
            <span>{item.label}</span>
          </div>
        ))}
    </div>
  );
}