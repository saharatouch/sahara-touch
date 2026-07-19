import CarCard from "./CarCard";
import type { Car } from "@/types/car";

type Props = {
  cars: Car[];
};

export default function CarGrid({ cars }: Props) {
  if (cars.length === 0) {
    return (
      <p className="mt-6 text-muted-foreground">
        No cars found.
      </p>
    );
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cars.map((car) => (
        <CarCard
          key={car.id}
          car={car}
        />
      ))}
    </div>
  );
}