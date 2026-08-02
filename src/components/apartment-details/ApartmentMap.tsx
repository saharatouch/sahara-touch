"use client";

import { MapPin, Navigation } from "lucide-react";

type ApartmentMapProps = {
  city: string;
};

export default function ApartmentMap({
  city,
}: ApartmentMapProps) {
  return (
    <section className="mt-14">

      <div
        className="
        overflow-hidden
        rounded-[34px]
        border
        border-[#ECE7DE]
        bg-white
        shadow-sm
      "
      >

        {/* Header */}

        <div className="p-10 pb-6">

          <div className="flex items-center gap-3">

            <MapPin
              size={28}
              className="text-[#C9956B]"
            />

            <div>

              <h2
                className="
                text-3xl
                font-bold
                tracking-tight
                text-[#181818]
              "
              >
                Where you'll be
              </h2>

              <p className="mt-2 text-gray-500">
                {city}, Southern Morocco
              </p>

            </div>

          </div>

        </div>

        {/* Google Map */}

        <div className="relative h-[500px] w-full">

          <iframe
            title="Apartment Location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              city + ", Morocco"
            )}&output=embed`}
            className="h-full w-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />

        </div>

        {/* Footer */}

        <div
          className="
          flex
          items-center
          justify-between
          border-t
          border-[#ECE7DE]
          p-8
        "
        >

          <div>

            <h3 className="font-semibold text-[#181818]">
              Excellent Location
            </h3>

            <p className="mt-2 text-gray-500">
              Close to beaches, restaurants, cafés and city attractions.
            </p>

          </div>

          <button
            className="
            flex
            items-center
            gap-3
            rounded-2xl
            bg-[#C9956B]
            px-6
            py-3
            font-semibold
            text-white
            transition-all
            duration-300
            hover:bg-[#B8865E]
          "
          >

            <Navigation size={18} />

            Open in Google Maps

          </button>

        </div>

      </div>

    </section>
  );
}