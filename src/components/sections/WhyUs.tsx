import {
  ShieldCheck,
  Star,
  Headphones,
  BadgeCheck,
} from "lucide-react";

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
    <section className="bg-[#FAF8F5] py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-[#F4E7D4] px-4 py-2 text-sm font-semibold text-[#C9956B]">
            Why Sahara Touch
          </span>

          <h2 className="mt-6 text-5xl font-bold">
            Travel with confidence
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-500">
            We combine premium hospitality with trusted local
            expertise to create unforgettable journeys across
            Southern Morocco.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((feature) => {

            const Icon = feature.icon;

            return (

              <div
                key={feature.title}
                className="
                  rounded-[28px]
                  border
                  border-[#ECE4D8]
                  bg-white
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:shadow-xl
                "
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F8F4EE]">

                  <Icon
                    className="h-8 w-8 text-[#C9956B]"
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold">

                  {feature.title}

                </h3>

                <p className="mt-4 leading-7 text-gray-500">

                  {feature.description}

                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}