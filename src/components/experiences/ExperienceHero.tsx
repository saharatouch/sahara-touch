"use client";

import { Compass, Sparkles } from "lucide-react";
import SearchBar from "@/components/search/SearchBar";

export default function ExperienceHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#ECE7DE] pt-28 pb-20 sm:pt-36 sm:pb-24">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out hover:scale-105"
        style={{ backgroundImage: "url('/images/categories/experiences.PNG')" }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 backdrop-blur-[2px]" />

      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9956B]/25 blur-[140px]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D0B0]/40 bg-black/40 px-4 py-1.5 text-[10px] font-semibold tracking-[0.25em] uppercase text-[#F3C78F] backdrop-blur-md shadow-lg sm:text-xs">
          <Sparkles size={13} className="animate-pulse text-[#F3C78F]" />
          <span>Curated Saharan Adventures</span>
        </div>

        {/* Heading */}
        <h1 className="mt-6 max-w-3xl font-serif text-3xl font-normal leading-[1.15] tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
          See Southern Morocco{" "}
          <span className="font-serif italic text-[#F3C78F] underline decoration-[#F3C78F]/30 underline-offset-8">
            Differently
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 max-w-xl font-serif text-sm font-light italic leading-relaxed text-white/90 sm:text-base">
          Meaningful local activities and private desert expeditions, tailored with precision and authentic Saharan warmth.
        </p>

  {/* Search Bar Wrapper (Cleaned - No background gradient & no shadow) */}
        <div className="relative z-30 mt-10 w-full max-w-3xl">
          <SearchBar defaultService="cars" />
        </div>

        {/* Quick Highlights */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {["Private Desert Tours", "Kitesurfing Masterclasses", "Nomadic Gastronomy", "Stargazing Nights"].map((tag) => (
            <div key={tag} className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-light text-white/90 backdrop-blur-md shadow-sm transition-colors hover:bg-black/60">
              <Compass size={13} className="text-[#F3C78F]" />
              <span>{tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}