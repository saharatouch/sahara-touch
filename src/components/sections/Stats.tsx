import {
  Building2,
  Users,
  Car,
  Star,
} from "lucide-react";

import STContainer from "@/components/shared/STContainer";

const stats = [
  {
    icon: Building2,
    value: "500+",
    label: "Luxury Properties",
  },
  {
    icon: Car,
    value: "200+",
    label: "Premium Vehicles",
  },
  {
    icon: Users,
    value: "10K+",
    label: "Happy Travelers",
  },
  {
    icon: Star,
    value: "4.9",
    label: "Average Rating",
  },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#111111] py-28 text-white">

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#C9956B]/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#C9956B]/10 blur-3xl" />

      <STContainer>

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span
            className="
              inline-flex
              rounded-full
              border
              border-[#C9956B]/30
              bg-[#C9956B]/10
              px-5
              py-2
              text-xs
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#D8B67A]
            "
          >
            Our Numbers
          </span>

          <h2 className="mt-6 text-4xl font-bold lg:text-5xl">
            Trusted Across
            <br />
            Southern Morocco
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/70">
            Every booking reflects our commitment to premium
            hospitality and exceptional local experiences.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.label}
                className="
                  group
                  rounded-[34px]
                  border
                  border-white/10
                  bg-white/5
                  p-10
                  text-center
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-[#C9956B]
                  hover:bg-white/[0.08]
                "
              >

                <div
                  className="
                    mx-auto
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-3xl
                    bg-[#C9956B]/10
                    transition-all
                    duration-300
                    group-hover:bg-[#C9956B]
                  "
                >

                  <Icon
                    size={36}
                    className="
                      text-[#D8B67A]
                      transition-all
                      duration-300
                      group-hover:text-white
                    "
                  />

                </div>

                <h3 className="mt-8 text-5xl font-bold">
                  {item.value}
                </h3>

                <p className="mt-3 text-[15px] tracking-wide text-white/70">
                  {item.label}
                </p>

              </div>

            );

          })}

        </div>

      </STContainer>

    </section>
  );
}