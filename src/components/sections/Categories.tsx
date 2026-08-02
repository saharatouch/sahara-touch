import {
  Building2,
  Car,
  Tent,
  CalendarDays,
  Plane,
} from "lucide-react";

import CategoryCard from "@/components/cards/CategoryCard";

const categories = [
  {
    title: "Luxury Stays",
    subtitle: "Apartments, Villas & Boutique Hotels",
    href: "/apartments",
    icon: Building2,
  },
  {
    title: "Premium Cars",
    subtitle: "Luxury & Economy Rental Cars",
    href: "/cars",
    icon: Car,
  },
  {
    title: "Desert Camps",
    subtitle: "Authentic Sahara Experiences",
    href: "/camps",
    icon: Tent,
  },
  {
    title: "Experiences",
    subtitle: "Tours & Local Activities",
    href: "/experiences",
    icon: CalendarDays,
  },
  {
    title: "Airport Transfer",
    subtitle: "Private & VIP Transportation",
    href: "/transport",
    icon: Plane,
  },
];

export default function Categories() {
  return (
    <section className="relative overflow-hidden bg-[#F8F6F3] py-24">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-[-120px] top-[-120px] h-[320px] w-[320px] rounded-full bg-[#C9956B]/5 blur-3xl" />

        <div className="absolute bottom-[-150px] right-[-150px] h-[380px] w-[380px] rounded-full bg-[#C9956B]/5 blur-3xl" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span
            className="
            inline-flex
            items-center
            rounded-full
            border
            border-[#E6D5BF]
            bg-[#F7ECDF]
            px-5
            py-2
            text-xs
            font-semibold
            uppercase
            tracking-[0.25em]
            text-[#C9956B]
          "
          >
            Premium Services
          </span>

          <h2
            className="
            mt-6
            text-4xl
            font-bold
            tracking-tight
            text-[#161616]
            md:text-5xl
          "
          >
            Everything You Need
            <br />
            In One Place
          </h2>

          <p
            className="
            mx-auto
            mt-6
            max-w-2xl
            text-[17px]
            leading-8
            text-[#6B7280]
          "
          >
            Discover luxury accommodations, premium mobility,
            unforgettable experiences and airport transfers
            across Southern Morocco with one elegant platform.
          </p>

        </div>

        {/* Cards */}

        <div
          className="
          grid
          gap-7
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-5
        "
        >
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              title={category.title}
              subtitle={category.subtitle}
              href={category.href}
              icon={category.icon}
            />
          ))}
        </div>

      </div>

    </section>
  );
}