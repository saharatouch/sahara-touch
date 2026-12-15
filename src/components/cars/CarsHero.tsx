"use client";

import { Sparkles, Car, ShieldCheck, KeyRound } from "lucide-react";
import SearchBar from "@/components/search/SearchBar";

export default function CarsHero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 border-b border-[#ECE7DE]">
      {/* Background Image with slight zoom animation */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out hover:scale-105"
        style={{
          backgroundImage: "url('/images/categories/cars.PNG')",
        }}
      />

      {/* Premium Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 backdrop-blur-[2px]" />

      {/* Ambient Lighting */}
      <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-96 w-[500px] rounded-full bg-[#C9956B]/25 blur-[140px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center z-10">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D0B0]/40 bg-black/40 px-4 py-1.5 text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#F3C78F] backdrop-blur-md shadow-lg transition-transform hover:scale-105">
          <Sparkles size={13} className="text-[#F3C78F] animate-pulse" />
          <span>Premium Fleet & Mobility</span>
        </div>

        {/* Main Heading */}
        <h1 className="mt-6 font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white drop-shadow-lg leading-[1.15] max-w-3xl">
          Explore Morocco in Ultimate{" "}
          <span className="italic font-serif text-[#F3C78F] underline decoration-[#F3C78F]/30 underline-offset-8">
            Comfort & Style
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 max-w-xl font-serif text-sm sm:text-base italic font-light leading-relaxed text-white/90">
          From luxury SUVs and 4x4 desert cruisers to premium sedans across
          <span className="block font-sans not-italic font-semibold uppercase tracking-[0.2em] text-[#F3C78F] text-xs sm:text-sm mt-2">
            Laayoune, Southern Morocco
          </span>
        </p>

        {/* Search Bar Wrapper (Cleaned - No background gradient & no shadow) */}
        <div className="relative z-30 mt-10 w-full max-w-3xl">
          <SearchBar defaultService="cars" />
        </div>

        {/* Feature Badges */}
        <div className="relative z-10 mt-10 flex flex-wrap justify-center items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-light text-white/90 backdrop-blur-md shadow-sm transition-colors hover:bg-black/60">
            <Car size={14} className="text-[#F3C78F]" />
            <span><strong className="font-medium text-white">4x4 & SUVs</strong> Available</span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-light text-white/90 backdrop-blur-md shadow-sm transition-colors hover:bg-black/60">
            <KeyRound size={14} className="text-[#F3C78F]" />
            <span>Self-Drive or <strong className="font-medium text-white">Chauffeur</strong></span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-light text-white/90 backdrop-blur-md shadow-sm transition-colors hover:bg-black/60">
            <ShieldCheck size={14} className="text-[#F3C78F]" />
            <span>Comprehensive Insurance</span>
          </div>
        </div>

      </div>
    </section>
  );
}