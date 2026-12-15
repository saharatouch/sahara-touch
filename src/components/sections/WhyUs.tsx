import {
  ShieldCheck,
  Star,
  Headphones,
  BadgeCheck,
} from "lucide-react";

import STContainer from "@/components/shared/STContainer";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Platform",
    description:
      "Every property, vehicle and experience is carefully verified before being listed.",
  },
  {
    icon: Star,
    title: "Premium Quality",
    description:
      "A curated collection of luxury stays, vehicles and unique experiences.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our team is available anytime to help you before, during and after your trip.",
  },
  {
    icon: BadgeCheck,
    title: "Best Value",
    description:
      "Competitive prices with premium quality and exceptional service.",
  },
];

export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] py-6 sm:py-8 md:py-10">
      {/* Background Lights */}
      <div className="absolute left-0 top-0 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-[#C9956B]/10 blur-3xl pointer-events-none" />
      <div className="absolute right-0 bottom-0 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-[#C9956B]/10 blur-3xl pointer-events-none" />

      <STContainer>
        {/* Header Section Centered */}
        <div className="mx-auto mb-4 sm:mb-6 max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-[#E8D0B0]/40 bg-[#F7ECDF]/60 px-3 py-0.5 text-[9px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#C9956B] backdrop-blur-xs">
            Why Sahara Touch
          </span>

          <h2 className="mt-2 text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#161616] leading-tight">
            Travel With Confidence
          </h2>

          <p className="mx-auto mt-1.5 max-w-xl text-[11px] sm:text-xs md:text-sm leading-relaxed text-[#6B7280]">
            We combine premium hospitality with trusted local expertise to create
            unforgettable journeys across Southern Morocco.
          </p>
        </div>

        {/* Horizontal Scroll on Mobile / Grid on Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-2 scrollbar-none lg:grid lg:grid-cols-4 sm:gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="
                  group
                  min-w-[200px]
                  xs:min-w-[240px]
                  flex-1
                  snap-center
                  shrink-0
                  flex
                  flex-col
                  rounded-2xl
                  sm:rounded-3xl
                  border
                  border-[#ECE4D8]
                  bg-white
                  p-3.5
                  sm:p-5
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#C9956B]
                  hover:shadow-[0_15px_40px_rgba(0,0,0,.08)]
                "
              >
                <div className="flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[#F8F4EE] transition-all duration-300 group-hover:bg-[#C9956B]">
                  <Icon className="h-4 w-4 sm:h-6 sm:w-6 text-[#C9956B] transition-colors duration-300 group-hover:text-white" />
                </div>

                <h3 className="mt-3 text-sm sm:text-lg font-bold text-[#161616]">
                  {feature.title}
                </h3>

                <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-gray-500 line-clamp-3">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </STContainer>
    </section>
  );
}