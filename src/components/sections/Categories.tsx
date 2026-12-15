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
    <section className="relative overflow-hidden bg-[#FAF8F5] py-4 sm:py-6 md:py-8">
      {/* Background Lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[-80px] top-[-80px] h-[160px] w-[160px] sm:h-[240px] sm:w-[240px] rounded-full bg-[#C9956B]/10 blur-3xl" />
        <div className="absolute bottom-[-100px] right-[-100px] h-[200px] w-[200px] sm:h-[280px] sm:w-[280px] rounded-full bg-[#C9956B]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Heading Header */}
        <div className="mx-auto mb-4 sm:mb-6 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#E8D0B0]/40 bg-[#F7ECDF]/60 px-3 py-0.5 text-[9px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#C9956B] backdrop-blur-xs">
            Premium Services
          </span>

          <h2 className="mt-2 font-sans text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#161616] leading-tight">
            Everything You Need <span className="hidden xs:inline">In One Place</span>
          </h2>

          <p className="mx-auto mt-1.5 max-w-xl font-sans text-[11px] sm:text-xs md:text-sm leading-relaxed text-[#6B7280]">
            Discover luxury accommodations, premium mobility, unforgettable
            experiences and airport transfers across Southern Morocco.
          </p>
        </div>

        {/* Dynamic Responsive Grid Layout (3 cards per row on mobile, 5 on large screens) */}
        <div className="grid grid-cols-2 min-[420px]:grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3.5 lg:gap-4">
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