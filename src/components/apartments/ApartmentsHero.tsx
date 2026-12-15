"use client";

import { Star, ShieldCheck, Building2, Sparkles } from "lucide-react";
import StaySearchBar from "./StaySearchBar";

export default function ApartmentsHero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20 border-b border-[#ECE7DE]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{
          backgroundImage: "url('/images/listings/stay-1.png')",
        }}
      />

      {/* Luxury Dark Overlay + Soft Gaussian Blur on Background */}
      <div className="absolute inset-0 bg-black/55 backdrop-blur-[3px]" />

      {/* Subtle Warm Ambient Lights */}
      <div className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#C9956B]/20 blur-[120px] pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 text-center z-10">
        
        {/* Top Luxury Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D0B0]/30 bg-black/35 px-4 py-1.5 text-[10px] sm:text-xs font-medium tracking-[0.25em] uppercase text-[#F3C78F] backdrop-blur-md shadow-xs">
          <Sparkles size={12} className="text-[#F3C78F]" />
          <span>Premium Stay Collection</span>
        </div>

        {/* Hero Title - Refined Serif Typography */}
        <h1 className="mt-6 font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white drop-shadow-md leading-[1.15]">
          Find Your Perfect{" "}
          <span className="italic font-serif text-[#F3C78F]">
            Luxury Stay
          </span>
        </h1>

        {/* Subtitle / Description - Refined Layout & Typography */}
        <p className="mt-4 max-w-xl font-serif text-sm sm:text-base italic font-light leading-relaxed text-white/90">
          Discover premium apartments, boutique hotels and authentic desert camps across
          <span className="block font-sans not-italic font-semibold uppercase tracking-[0.2em] text-[#F3C78F] text-xs sm:text-sm mt-2">
            Laayoune, Southern Morocco
          </span>
        </p>

        {/* Search Bar Container */}
        <div className="relative z-30 mt-8 w-full max-w-3xl">
          <StaySearchBar />
        </div>

        {/* Luxury Stats Badges */}
        <div className="relative z-10 mt-10 flex flex-wrap justify-center items-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-light text-white/90 backdrop-blur-md shadow-xs transition-colors hover:border-[#F3C78F]/50">
            <Star size={13} className="text-[#F3C78F] fill-[#F3C78F]" />
            <span>
              <strong className="font-semibold text-white">4.9</strong> Guest Rating
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-light text-white/90 backdrop-blur-md shadow-xs transition-colors hover:border-[#F3C78F]/50">
            <Building2 size={13} className="text-[#F3C78F]" />
            <span>
              <strong className="font-semibold text-white">250+</strong> Premium Stays
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-light text-white/90 backdrop-blur-md shadow-xs transition-colors hover:border-[#F3C78F]/50">
            <ShieldCheck size={13} className="text-[#F3C78F]" />
            <span>Verified Luxury Hosts</span>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <div className="animate-bounce">
            <div className="flex h-8 w-5 justify-center rounded-full border border-white/30 p-1">
              <div className="h-1.5 w-1.5 rounded-full bg-[#F3C78F]" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}