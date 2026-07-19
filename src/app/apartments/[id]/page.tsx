import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import ImageGallery from "@/components/ui/ImageGallery";

import { getApartment } from "@/lib/apartment";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ApartmentDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const apartment = await getApartment(id);

  if (!apartment) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>

          <ImageGallery
            title={apartment.title}
            images={[
              apartment.image_url,
              apartment.image_url_2 ?? "",
              apartment.image_url_3 ?? "",
              apartment.image_url_4 ?? "",
            ]}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">

            <div>

              <h1 className="text-4xl font-bold">
                {apartment.title}
              </h1>

              <p className="mt-3 text-lg text-gray-600">
                📍 {apartment.city}
              </p>

              <div className="mt-6 flex flex-wrap gap-6 text-lg">

                <span>🛏 {apartment.bedrooms} Bedrooms</span>

                <span>🛁 {apartment.bathrooms} Bathrooms</span>

                <span>👥 {apartment.guests} Guests</span>

              </div>

              <div className="mt-10">

                <h2 className="text-2xl font-bold">
                  Description
                </h2>

                <p className="mt-4 leading-8 text-gray-700">
                  {apartment.description || "No description available."}
                </p>

              </div>

            </div>

            <aside className="h-fit rounded-2xl border bg-white p-6 shadow-sm">

              <h2 className="text-3xl font-bold text-[#C9A96E]">
                {apartment.price} MAD
              </h2>

              <p className="mt-2 text-gray-500">
                Per night
              </p>

              <Link
                href={`/bookings/new?id=${apartment.id}&type=apartment&price=${apartment.price}`}
                className="
                  mt-8
                  block
                  w-full
                  rounded-xl
                  bg-black
                  py-4
                  text-center
                  text-lg
                  font-semibold
                  text-white
                  transition
                  hover:bg-neutral-800
                "
              >
                Book Now
              </Link>

            </aside>

          </div>

        </STContainer>
      </main>
    </>
  );
}