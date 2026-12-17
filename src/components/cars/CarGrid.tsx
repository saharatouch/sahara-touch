import CarCard, { CarType } from "./CarCard";

type Props = {
  cars: CarType[];
};

export default function CarGrid({ cars }: Props) {
  if (!cars || cars.length === 0) {
    return (
      <div className="flex min-h-[160px] flex-col items-center justify-center rounded-xl border border-dashed border-[#C9956B]/40 bg-white/90 p-4 text-center shadow-2xs sm:min-h-[190px] sm:rounded-2xl sm:p-6">
        <p className="font-serif text-xs font-medium text-[#1D1A17] sm:text-base">
          No cars found matching your request.
        </p>
        <p className="mt-1 text-[11px] text-[#716A63] sm:text-xs">
          Try adjusting your filters or check back later for new vehicles.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}