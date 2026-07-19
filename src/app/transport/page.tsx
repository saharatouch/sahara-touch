import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import TransportCard from "@/components/transport/TransportCard";

import { getTransportServices } from "@/lib/transport";

export default async function TransportPage() {
  const transportServices = await getTransportServices();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>

          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              Transport
            </h1>

            <p className="mt-3 text-gray-600">
              Airport transfers, private drivers and desert transport.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {transportServices.map((transport) => (
              <TransportCard
                key={transport.id}
                transport={transport}
              />
            ))}
          </div>

        </STContainer>
      </main>
    </>
  );
}