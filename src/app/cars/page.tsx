import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import CarCard from "@/components/cars/CarCard";
import { getCars } from "@/lib/cars";

export default async function CarsPage() {
  const cars = await getCars();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>
          <h1 className="mb-8 text-4xl font-bold">
            Available Cars
          </h1>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </STContainer>
      </main>
    </>
  );
}