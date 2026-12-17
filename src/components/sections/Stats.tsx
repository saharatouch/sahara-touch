"use client";

import { useState } from "react";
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
    value: "85+",
    label: "Luxury Properties",
  },
  {
    icon: Car,
    value: "65+",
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
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  const handleToggle = (label: string) => {
    setSelectedLabel((prev) => (prev === label ? null : label));
  };

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#111111] py-5 text-white sm:py-7 md:py-8">
      {/* Background Lights */}
      <div className="pointer-events-none absolute -left-16 top-0 h-44 w-44 rounded-full bg-[#C9956B]/10 blur-3xl sm:h-60 sm:w-60" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-[#C9956B]/10 blur-3xl sm:h-64 sm:w-64" />

      <STContainer>
        {/* Header Section Centered */}
        <div className="mx-auto mb-3.5 max-w-2xl text-center sm:mb-5">
          <span className="inline-flex rounded-full border border-[#C9956B]/30 bg-[#C9956B]/10 px-3 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D8B67A] sm:text-xs">
            Our Numbers • Morocco
          </span>

          <h2 className="mt-1.5 font-serif text-lg font-bold tracking-tight leading-tight sm:text-2xl lg:text-3xl">
            Trusted Across Southern Morocco
          </h2>

          <p className="mx-auto mt-1 max-w-xl text-[11px] leading-relaxed text-white/70 sm:text-xs md:text-sm">
            Every booking reflects refined hospitality and dependable local experiences across Morocco.
          </p>
        </div>

        {/* Horizontal Scroll on Mobile / Grid on Desktop */}
        <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1.5 scrollbar-none sm:gap-3 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {stats.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedLabel === item.label;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleToggle(item.label)}
                aria-pressed={isSelected}
                className={`group flex min-w-[116px] shrink-0 snap-center flex-col items-center justify-center rounded-2xl border p-2.5 text-center backdrop-blur-xl transition-all duration-200 active:scale-[0.98] sm:min-w-[148px] sm:rounded-3xl sm:p-4 lg:min-w-0 ${
                  isSelected
                    ? "border-[#C9956B] bg-white/[0.1] shadow-sm ring-1 ring-[#C9956B]/40"
                    : "border-white/10 bg-white/5 hover:-translate-y-0.5 hover:border-[#C9956B]/70 hover:bg-white/[0.08]"
                }`}
              >
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors duration-200 sm:h-10 sm:w-10 sm:rounded-2xl ${
                    isSelected
                      ? "bg-[#C9956B] text-white"
                      : "bg-[#C9956B]/10 text-[#D8B67A] group-hover:bg-[#C9956B] group-hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                <h3 className="mt-1.5 font-serif text-sm font-extrabold tracking-tight text-white sm:text-xl">
                  {item.value}
                </h3>

                <p className="mt-0.5 line-clamp-1 text-[10px] tracking-wide text-white/70 sm:text-xs">
                  {item.label}
                </p>
              </button>
            );
          })}
        </div>
      </STContainer>
    </section>
  );
}