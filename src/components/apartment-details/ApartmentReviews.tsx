"use client";

import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Sarah M.",
    country: "France",
    rating: 5,
    comment:
      "Amazing apartment with beautiful design. Everything was clean and exactly as shown in the photos. Highly recommended.",
  },
  {
    id: 2,
    name: "Ahmed B.",
    country: "Morocco",
    rating: 5,
    comment:
      "Perfect location in Laayoune. Luxury experience from check-in to check-out. We'll definitely come back.",
  },
  {
    id: 3,
    name: "Emily W.",
    country: "United Kingdom",
    rating: 5,
    comment:
      "The host was incredibly helpful. Premium service, modern furniture and a very relaxing atmosphere.",
  },
];

export default function ApartmentReviews() {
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

        {/* Header */}

        <div className="flex items-center gap-3">

          <Star
            className="fill-[#C9956B] text-[#C9956B]"
            size={28}
          />

          <h2
            className="
            text-3xl
            font-bold
            tracking-tight
            text-[#181818]
          "
          >
            4.98 · 126 Reviews
          </h2>

        </div>

        {/* Reviews */}

        <div className="mt-10 grid gap-6 lg:grid-cols-3">

          {reviews.map((review) => (

            <div
              key={review.id}
              className="
              rounded-3xl
              border
              border-[#ECE7DE]
              bg-[#F8F6F3]
              p-7
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-lg
            "
            >

              {/* User */}

              <div className="flex items-center gap-4">

                <div
                  className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-full
                  bg-[#C9956B]
                  text-lg
                  font-bold
                  text-white
                "
                >
                  {review.name.charAt(0)}
                </div>

                <div>

                  <h3 className="font-semibold">
                    {review.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {review.country}
                  </p>

                </div>

              </div>

              {/* Stars */}

              <div className="mt-5 flex gap-1">

                {Array.from({ length: review.rating }).map((_, index) => (

                  <Star
                    key={index}
                    size={17}
                    className="fill-[#C9956B] text-[#C9956B]"
                  />

                ))}

              </div>

              {/* Comment */}

              <p
                className="
                mt-5
                leading-8
                text-gray-600
              "
              >
                {review.comment}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}