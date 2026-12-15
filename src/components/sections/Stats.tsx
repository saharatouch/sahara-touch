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
    <section className="relative overflow-hidden bg-[#111111] py-6 sm:py-8 md:py-10 text-white">
      {/* Background Lights */}
      <div className="absolute left-0 top-0 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-[#C9956B]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-[#C9956B]/10 blur-3xl pointer-events-none" />

      <STContainer>
        {/* Header Section Centered */}
        <div className="mx-auto mb-4 sm:mb-6 max-w-2xl text-center">
          <span
            className="
              inline-flex
              rounded-full
              border
              border-[#C9956B]/30
              bg-[#C9956B]/10
              px-3
              py-0.5
              text-[9px]
              sm:text-xs
              font-semibold
              uppercase
              tracking-[0.2em]
              text-[#D8B67A]
            "
          >
            Our Numbers
          </span>

          <h2 className="mt-2 text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
            Trusted Across Southern Morocco
          </h2>

          <p className="mx-auto mt-1.5 max-w-xl text-[11px] sm:text-xs md:text-sm leading-relaxed text-white/70">
            Every booking reflects our commitment to premium
            hospitality and exceptional local experiences.
          </p>
        </div>

        {/* Horizontal Scroll on Mobile / Grid on Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-2 scrollbar-none lg:grid lg:grid-cols-4 sm:gap-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="
                  group
                  min-w-[130px]
                  flex-1
                  snap-center
                  shrink-0
                  flex
                  flex-col
                  items-center
                  justify-center
                  rounded-2xl
                  sm:rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  p-3.5
                  sm:p-5
                  text-center
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#C9956B]
                  hover:bg-white/[0.08]
                "
              >
                <div
                  className="
                    flex
                    h-9
                    w-9
                    sm:h-12
                    sm:w-12
                    items-center
                    justify-center
                    rounded-xl
                    sm:rounded-2xl
                    bg-[#C9956B]/10
                    transition-all
                    duration-300
                    group-hover:bg-[#C9956B]
                  "
                >
                  <Icon
                    size={18}
                    className="
                      text-[#D8B67A]
                      transition-all
                      duration-300
                      group-hover:text-white
                      sm:w-[22px]
                      sm:h-[22px]
                    "
                  />
                </div>

                <h3 className="mt-2 text-lg sm:text-3xl font-extrabold tracking-tight text-white">
                  {item.value}
                </h3>

                <p className="mt-0.5 text-[10px] sm:text-xs tracking-wide text-white/70 line-clamp-1">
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