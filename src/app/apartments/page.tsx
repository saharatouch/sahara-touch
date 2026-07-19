import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import ApartmentCard from "@/components/apartments/ApartmentCard";
import { getApartments } from "@/lib/apartments";

export default async function ApartmentsPage() {
  const apartments = await getApartments();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>
          <h1 className="mb-8 text-4xl font-bold">
            Available Apartments
          </h1>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {apartments.map((apartment) => (
              <ApartmentCard
                key={apartment.id}
                apartment={apartment}
              />
            ))}
          </div>
        </STContainer>
      </main>
    </>
  );
}