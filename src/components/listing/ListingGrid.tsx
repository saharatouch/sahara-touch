import ListingCard, {
  type ListingItem,
} from "./ListingCard";

type Props = {
  items: ListingItem[];
  emptyMessage?: string;
};

export default function ListingGrid({
  items,
  emptyMessage = "No listings found.",
}: Props) {
  if (items.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-[#C9A96E]/50 bg-white p-12 text-center">
        <p className="text-lg font-semibold">
          Nothing here yet
        </p>

        <p className="mt-2 text-sm text-muted-foreground">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <ListingCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}