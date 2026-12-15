import CarCard, { CarType } from "./CarCard";

type Props = {
  cars: CarType[];
};

export default function CarGrid({ cars }: Props) {
  if (!cars || cars.length === 0) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#ECE7DE] bg-white p-8 text-center">
        <p className="font-serif text-base text-[#716A63]">
          No cars found matching your request.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}