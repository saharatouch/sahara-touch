type Props = {
  type: string;
};

const icons: Record<string, string> = {
  apartment: "🏠",
  car: "🚗",
  camp: "🏕️",
  event: "🎉",
  tour: "🐪",
  transfer: "✈️",
};

export default function ListingBadge({ type }: Props) {
  return (
    <span className="rounded-full bg-[#C9A96E] px-3 py-1 text-xs font-semibold text-white">
      {icons[type] ?? "📍"} {type}
    </span>
  );
}