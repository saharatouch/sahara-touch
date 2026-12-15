import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import ImageGallery from "@/components/ui/ImageGallery";

import { getTransportServiceById } from "@/lib/transport";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function TransportDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const transport = await getTransportServiceById(id);

  if (!transport) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">

        <STContainer>

          <ImageGallery
            title={transport.title}
            images={[
              transport.image_url,
              transport.image_url_2 ?? "",
              transport.image_url_3 ?? "",
              transport.image_url_4 ?? "",
            ]}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">

            <div>

              <h1 className="text-4xl font-bold">
                {transport.title}
              </h1>

              <p className="mt-3 text-lg text-gray-600">
                📍 {transport.city}
              </p>

              <div className="mt-6 flex flex-wrap gap-6">

                <span>🚐 {transport.vehicle_type}</span>

                <span>👥 {transport.seats} Seats</span>

                <span>
                  ⭐ {transport.rating} ({transport.reviews_count})
                </span>

              </div>

              <div className="mt-10">

                <h2 className="text-2xl font-bold">
                  Description
                </h2>

                <p className="mt-4 leading-8 text-gray-700">
                  {transport.description}
                </p>

              </div>

            </div>

            <aside className="rounded-2xl border bg-white p-6 shadow">

              <h2 className="text-3xl font-bold text-[#C9A96E]">
                {transport.price} MAD
              </h2>

              <p className="mt-2 text-gray-500">
                Per Trip
              </p>

              <Link
                href={`/bookings/new?id=${transport.id}&type=transport&price=${transport.price}`}
                className="mt-8 block w-full rounded-xl bg-black py-4 text-center text-lg font-semibold text-white transition hover:bg-neutral-800"
              >
                Book Transport
              </Link>

            </aside>

          </div>

        </STContainer>

      </main>
    </>
  );
}