import TourCard from "./TourCard";
import type { Tour } from "@/types/tour";

type Props = {
  tours: Tour[];
};

export default function TourGrid({ tours }: Props) {
  if (tours.length === 0) {
    return (
      <p className="mt-6 text-muted-foreground">
        No tours found.
      </p>
    );
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour) => (
        <TourCard
          key={tour.id}
          tour={tour}
        />
      ))}
    </div>
  );
}