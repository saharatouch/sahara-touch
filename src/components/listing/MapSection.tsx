import { MapPin, Navigation } from "lucide-react";

type MapSectionProps = {
  city: string;
};

export default function MapSection({
  city,
}: MapSectionProps) {
  return (
    <section>

      <div className="mb-8 h-px bg-[#ECE7DE]" />

      <h3 className="text-2xl font-bold">
        Location
      </h3>

      <p className="mt-3 text-gray-500">
        Discover the surrounding area and nearby attractions.
      </p>

      <div
        className="
          mt-8
          overflow-hidden
          rounded-[28px]
          border
          border-[#ECE7DE]
          bg-[#F8F5F2]
        "
      >

        <div
          className="
            flex
            h-[420px]
            items-center
            justify-center
            flex-col
            gap-4
          "
        >

          <MapPin
            className="text-[#C9956B]"
            size={50}
          />

          <h4 className="text-xl font-semibold">
            {city}
          </h4>

          <p className="text-gray-500">
            Interactive map coming soon.
          </p>

          <button
            className="
              mt-4
              flex
              items-center
              gap-2

              rounded-xl

              bg-[#C9956B]

              px-6
              py-3

              font-semibold
              text-white

              transition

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