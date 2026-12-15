import {
  Star,
  Quote,
} from "lucide-react";

import STContainer from "@/components/shared/STContainer";

const testimonials = [
  {
    name: "Sarah Johnson",
    country: "United Kingdom",
    rating: 5,
    image: "/images/users/user1.jpg",
    text:
      "The apartment exceeded every expectation. Clean, luxurious and the Sahara Touch team was incredibly professional.",
  },
  {
    name: "Mohamed Ali",
    country: "Morocco",
    rating: 5,
    image: "/images/users/user2.jpg",
    text:
      "Booking my rental car took less than two minutes. Everything was exactly as described.",
  },
  {
    name: "Emma Wilson",
    country: "Canada",
    rating: 5,
    image: "/images/users/user3.jpg",
    text:
      "One of the best travel experiences I've had. Great support and premium quality services.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white py-28">

      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-[#C9956B]/5 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#C9956B]/5 blur-3xl" />

      <STContainer>

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span
            className="
            inline-flex
            rounded-full
            border
            border-[#E8D7C2]
            bg-[#F7EFE5]
            px-5
            py-2
            text-xs
            font-semibold
            uppercase
            tracking-[0.25em]
            text-[#C9956B]
          "
          >
            Testimonials
          </span>

          <h2 className="mt-6 text-4xl font-bold lg:text-5xl">
            Loved By Travelers
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-500">
            Thousands of travelers trust Sahara Touch for
            unforgettable stays and premium experiences.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (

            <article
              key={item.name}
              className="
                group
                relative
                overflow-hidden
                rounded-[34px]
                border
                border-[#ECE6DE]
                bg-white
                p-8
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-[#C9956B]
                hover:shadow-[0_25px_70px_rgba(0,0,0,.10)]
              "
            >

              <Quote
                size={58}
                className="
                  absolute
                  right-8
                  top-8
                  text-[#C9956B]/10
                "
              />

              <div className="flex items-center gap-1">

                {Array.from({ length: item.rating }).map((_, i) => (

                  <Star
                    key={i}
                    size={18}
                    className="fill-[#C9956B] text-[#C9956B]"
                  />

                ))}

              </div>

              <p
                className="
                  mt-8
                  text-[17px]
                  leading-8
                  text-gray-600
                "
              >
                &quot;{item.text}&quot;
              </p>

              <div className="mt-10 flex items-center gap-4">

                <img
                  src={item.image}
                  alt={item.name}
                  className="
                    h-14
                    w-14
                    rounded-full
                    object-cover
                    ring-2
                    ring-[#F3E8D7]
                  "
                />

                <div>

                  <h4 className="font-semibold">
                    {item.name}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {item.country}
                  </p>

                </div>

              </div>

            </article>

          ))}

        </div>

      </STContainer>

    </section>
  );
}
