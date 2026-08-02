import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Sarah M.",
    date: "June 2026",
    rating: 5,
    comment:
      "Beautiful apartment, very clean and perfectly located. I highly recommend it.",
  },
  {
    id: 2,
    name: "Ahmed B.",
    date: "May 2026",
    rating: 5,
    comment:
      "Amazing host and excellent communication. The apartment exceeded our expectations.",
  },
  {
    id: 3,
    name: "Emma R.",
    date: "April 2026",
    rating: 4,
    comment:
      "Very comfortable stay with all amenities available. Would definitely come back.",
  },
];

export default function Reviews() {
  return (
    <section>

      <div className="mb-8 h-px bg-[#ECE7DE]" />

      <div className="flex items-center gap-3">

        <Star
          className="fill-yellow-400 text-yellow-400"
          size={26}
        />

        <h3 className="text-2xl font-bold">
          4.9 · 248 Reviews
        </h3>

      </div>

      {/* Rating summary */}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">

        {[
          ["Cleanliness", "4.9"],
          ["Communication", "5.0"],
          ["Location", "4.8"],
          ["Value", "4.8"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-2xl border border-[#ECE7DE] bg-white px-5 py-4"
          >
            <span className="font-medium">{label}</span>

            <span className="font-bold text-[#C9956B]">
              {value}
            </span>
          </div>
        ))}

      </div>

      {/* Reviews */}

      <div className="mt-10 space-y-6">

        {reviews.map((review) => (

          <article
            key={review.id}
            className="rounded-3xl border border-[#ECE7DE] bg-white p-6"
          >

            <div className="flex items-center justify-between">

              <div>

                <h4 className="font-bold">
                  {review.name}
                </h4>

                <p className="text-sm text-gray-500">
                  {review.date}
                </p>

              </div>

              <div className="flex items-center gap-1">

                {Array.from({ length: review.rating }).map((_, index) => (

                  <Star
                    key={index}
                    className="fill-yellow-400 text-yellow-400"
                    size={16}
                  />

                ))}

              </div>

            </div>

            <p className="mt-5 leading-7 text-gray-600">
              {review.comment}
            </p>

          </article>

        ))}

      </div>

      <button
        className="
          mt-8

          rounded-2xl

          border
          border-[#C9956B]

          px-6
          py-3

          font-semibold

          text-[#C9956B]

          transition

          hover:bg-[#C9956B]
          hover:text-white
        "
      >
        Show all reviews
      </button>

    </section>
  );
}