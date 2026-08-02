"use client";

type ApartmentDescriptionProps = {
  description: string | null;
};

export default function ApartmentDescription({
  description,
}: ApartmentDescriptionProps) {
  return (
    <section className="mt-14">

      <div
        className="
        rounded-[34px]
        border
        border-[#ECE7DE]
        bg-white
        p-10
        shadow-sm
      "
      >

        {/* Title */}

        <h2
          className="
          text-3xl
          font-bold
          tracking-tight
          text-[#181818]
        "
        >
          About this stay
        </h2>

        {/* Text */}

        <div
          className="
          mt-7
          space-y-6
          text-[17px]
          leading-9
          text-gray-600
        "
        >

          <p>
            {description ??
              "A thoughtfully prepared stay for guests who value comfort, calm and a sense of place."}
          </p>

          <p>
            Carefully designed for travelers seeking comfort,
            elegance and authentic hospitality in
            <span className="font-semibold text-[#C9956B]">
              {" "}Laayoune, Southern Morocco
            </span>.
          </p>

          <p>
            Enjoy spacious interiors, premium finishes,
            natural lighting, modern furniture and a peaceful
            atmosphere suitable for families, couples and
            business travelers.
          </p>

        </div>

        {/* Highlights */}

        <div
          className="
          mt-10
          grid
          gap-5
          md:grid-cols-2
          xl:grid-cols-4
        "
        >

          <div
            className="
            rounded-2xl
            bg-[#F8F6F3]
            p-5
          "
          >
            <h4 className="font-semibold">
              Premium Location
            </h4>

            <p className="mt-2 text-sm text-gray-500">
              Close to beaches, restaurants and city center.
            </p>
          </div>

          <div
            className="
            rounded-2xl
            bg-[#F8F6F3]
            p-5
          "
          >
            <h4 className="font-semibold">
              Luxury Interior
            </h4>

            <p className="mt-2 text-sm text-gray-500">
              Elegant furniture with premium materials.
            </p>
          </div>

          <div
            className="
            rounded-2xl
            bg-[#F8F6F3]
            p-5
          "
          >
            <h4 className="font-semibold">
              Verified Quality
            </h4>

            <p className="mt-2 text-sm text-gray-500">
              Every property is personally verified.
            </p>
          </div>

          <div
            className="
            rounded-2xl
            bg-[#F8F6F3]
            p-5
          "
          >
            <h4 className="font-semibold">
              Instant Booking
            </h4>

            <p className="mt-2 text-sm text-gray-500">
              Secure reservation with immediate confirmation.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}
