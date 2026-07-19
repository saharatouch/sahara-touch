import type { ListingType } from "@/types/listing";

type ListingTypeOption = {
  value: ListingType;
  label: string;
  icon: string;
  description: string;
};

const listingTypes: ListingTypeOption[] = [
  {
    value: "apartment",
    label: "Apartment",
    icon: "🏠",
    description: "Short-term rental accommodation",
  },
  {
    value: "car",
    label: "Car Rental",
    icon: "🚗",
    description: "Vehicle rental service",
  },
  {
    value: "camp",
    label: "Camp",
    icon: "🏕️",
    description: "Desert camp experience",
  },
  {
    value: "event",
    label: "Event",
    icon: "🎉",
    description: "Local events and activities",
  },
  {
    value: "tour",
    label: "Tour",
    icon: "🐪",
    description: "Guided tour experience",
  },
  {
    value: "transfer",
    label: "Transfer",
    icon: "✈️",
    description: "Airport or city transfer",
  },
];

type ChooseListingTypeProps = {
  selected: ListingType | null;
  onSelect: (type: ListingType) => void;
};

export default function ChooseListingType({
  selected,
  onSelect,
}: ChooseListingTypeProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {listingTypes.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onSelect(item.value)}
          className={`rounded-2xl border p-6 text-left transition ${
            selected === item.value
              ? "border-[#C9A96E] bg-[#C9A96E]/5 shadow-sm"
              : "border-border bg-white hover:border-[#C9A96E]/50 hover:shadow-sm"
          }`}
        >
          <span className="text-3xl">{item.icon}</span>
          <h3 className="mt-3 font-semibold">{item.label}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {item.description}
          </p>
        </button>
      ))}
    </div>
  );
}
