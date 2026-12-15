"use client";

import { Sparkles } from "lucide-react";
import SearchBar from "@/components/search/SearchBar";

export default function EventHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#ECE7DE] pt-36 pb-28 sm:pt-48 sm:pb-36 lg:pt-56 lg:pb-44">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out hover:scale-105"
        style={{ backgroundImage: "url('/images/categories/events.PNG')" }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/85 backdrop-blur-[2px]" />

      {/* Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9956B]/20 blur-[160px]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D0B0]/30 bg-black/50 px-4 py-1.5 text-[10px] font-semibold tracking-[0.25em] uppercase text-[#F3C78F] backdrop-blur-md shadow-xl sm:text-xs">
          <Sparkles size={13} className="animate-pulse text-[#F3C78F]" />
          <span>Cultural Gatherings & Festivals</span>
        </div>

        {/* Heading */}
        <h1 className="mt-6 max-w-4xl font-serif text-4xl font-normal leading-[1.12] tracking-tight text-white drop-shadow-md sm:text-6xl lg:text-7xl">
          Saharan Culture &{" "}
          <span className="font-serif italic text-[#F3C78F] underline decoration-[#F3C78F]/30 underline-offset-8">
            Gatherings
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 max-w-2xl font-serif text-base font-light italic leading-relaxed text-white/90 sm:text-lg">
          Join authentic music festivals, desert rallies, and private cultural summits across Southern Morocco.
        </p>

        {/* SearchBar pre-configured/open for Events */}
        <div className="mt-10 w-full max-w-4xl">
          <SearchBar initialType="events" defaultCategory="events" />
        </div>
      </div>
    </section>
  );
}