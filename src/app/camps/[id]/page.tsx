import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import ImageGallery from "@/components/ui/ImageGallery";

import { getCamp } from "@/lib/camps";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CampDetailsPage({ params }: Props) {
  const { id } = await params;

  const camp = await getCamp(id);

  if (!camp) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">
        <STContainer>

          <ImageGallery
            title={camp.title}
            images={[
              camp.image_url,
              camp.image_url_2 ?? "",
              camp.image_url_3 ?? "",
              camp.image_url_4 ?? "",
            ]}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">

            <div>

              <h1 className="text-4xl font-bold">
                {camp.title}
              </h1>

              <p className="mt-3 text-lg text-gray-600">
                📍 {camp.city}
              </p>

              <div className="mt-6 flex flex-wrap gap-6">

                <span>👥 {camp.capacity} Guests</span>

                {camp.breakfast && (
                  <span>🥐 Breakfast Included</span>
                )}

                {camp.dinner && (
                  <span>🍽 Dinner Included</span>
                )}

                <span>
                  ⭐ {camp.rating} ({camp.reviews_count})
                </span>

              </div>

              <div className="mt-10">

                <h2 className="text-2xl font-bold">
                  Description
                </h2>

                <p className="mt-4 leading-8 text-gray-700">
                  {camp.description}
                </p>

              </div>

            </div>

            <aside className="rounded-2xl border bg-white p-6 shadow">

              <h2 className="text-3xl font-bold text-[#C9A96E]">
                {camp.price} MAD
              </h2>

              <p className="mt-2 text-gray-500">
                Per night
              </p>

              <Link
                href={`/bookings/new?id=${camp.id}&type=camp&price=${camp.price}`}
                className="mt-8 block w-full rounded-xl bg-black py-4 text-center text-lg font-semibold text-white transition hover:bg-neutral-800"
              >
                Book Camp
              </Link>

            </aside>

          </div>

        </STContainer>
      </main>
    </>
  );
}