import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import ImageGallery from "@/components/ui/ImageGallery";

import { getEvent } from "@/lib/events";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EventDetailsPage({ params }: Props) {
  const { id } = await params;

  const event = await getEvent(id);

  if (!event) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-10">

        <STContainer>

          <ImageGallery
            title={event.title}
            images={[
              event.image_url,
              event.image_url_2 ?? "",
              event.image_url_3 ?? "",
              event.image_url_4 ?? "",
            ]}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">

            <div>

              <h1 className="text-4xl font-bold">
                {event.title}
              </h1>

              <p className="mt-3 text-lg text-gray-600">
                📍 {event.city}
              </p>

              <div className="mt-6 flex flex-wrap gap-6">

                <span>👥 {event.max_guests} Guests</span>

                <span>⏳ {event.duration}</span>

                <span>⭐ {event.rating} ({event.reviews_count})</span>

              </div>

              <div className="mt-10">

                <h2 className="text-2xl font-bold">
                  Description
                </h2>

                <p className="mt-4 leading-8 text-gray-700">
                  {event.description}
                </p>

              </div>

            </div>

            <aside className="rounded-2xl border bg-white p-6 shadow">

              <h2 className="text-3xl font-bold text-[#C9A96E]">
                {event.price} MAD
              </h2>

              <p className="mt-2 text-gray-500">
                Per person
              </p>

              <Link
                href={`/bookings/new?id=${event.id}&type=event&price=${event.price}`}
                className="mt-8 block w-full rounded-xl bg-black py-4 text-center text-lg font-semibold text-white transition hover:bg-neutral-800"
              >
                Book Event
              </Link>

            </aside>

          </div>

        </STContainer>

      </main>
    </>
  );
}