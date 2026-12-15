import CarCard, { CarType } from "./CarCard";

type Props = {
  cars: CarType[];
};

export default function CarGrid({ cars }: Props) {
  if (!cars || cars.length === 0) {
    return (
      <div className="flex min-h-[180px] flex-col items-center justify-center rounded-xl border border-dashed border-[#ECE7DE] bg-white p-5 text-center sm:rounded-2xl sm:p-6">
        <p className="font-serif text-sm text-[#716A63] sm:text-base">
          No cars found matching your request.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}