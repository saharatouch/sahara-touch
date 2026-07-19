import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import CampCard from "@/components/camps/CampCard";

import { getCamps } from "@/lib/camps";

export default async function CampsPage() {
  const camps = await getCamps();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>
          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              Desert Camps
            </h1>

            <p className="mt-3 text-gray-600">
              Discover the best camps in the Moroccan Sahara.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {camps.map((camp) => (
              <CampCard
                key={camp.id}
                camp={camp}
              />
            ))}
          </div>
        </STContainer>
      </main>
    </>
  );
}