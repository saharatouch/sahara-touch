import Link from "next/link";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";

import SearchBar from "@/components/search/SearchBar";
import STContainer from "@/components/shared/STContainer";
import { Button } from "@/components/ui/button";

// Luxury Editorial Font for Headline
const luxuryFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

// Modern Clean Font for Subtitle & UI

export default function Hero() {
  return (
    <section className="relative min-h-[480px] sm:min-h-[520px] md:min-h-[560px] w-full flex items-center mb-4 sm:mb-6">
      {/* Background wrapper */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Southern Morocco"
            fill
            priority
            className="object-cover object-center"
          />

          {/* Softer Overlay & Light Bottom Gradient */}
          <div className="absolute inset-0 bg-black/35 backdrop-blur-[0.5px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-[#FAF8F5]/60" />
        </div>
      </div>

      <STContainer className="relative z-10 w-full pt-6 sm:pt-8 pb-4">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center text-white px-2">
          {/* Badge */}
          <span className={`mb-2.5 rounded-full border border-[#C9A96E]/60 bg-black/30 px-3.5 py-0.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B67A] backdrop-blur-md ${"font-sans"}`}>
            Discover Southern Morocco
          </span>

          {/* Luxury Title - Single Line */}
          <h1
            className={`w-full whitespace-nowrap text-lg sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white drop-shadow-md leading-tight ${luxuryFont.className}`}
          >
            Discover the Soul of Southern Morocco
          </h1>

          {/* Description */}
          <p
            className={`mt-2.5 text-xs sm:text-sm md:text-base leading-relaxed text-white/90 max-w-xl font-normal drop-shadow-sm ${"font-sans"}`}
          >
            <span className="sm:whitespace-nowrap">
              Experience luxury, premium in <span className="font-semibold text-[#D8B67A]">
                Laayoune, Southern Morocco.
              </span>
            </span>
            <span className="block mt-0.5">
           
            </span>
          </p>

          {/* Buttons */}
          <div className={`mt-4 flex flex-wrap items-center justify-center gap-2.5 ${"font-sans"}`}>
            <Link href="/search">
              <Button
                size="sm"
                className="h-8 sm:h-9 rounded-full bg-[#C9A96E] px-5 text-xs font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-[#b98d57]"
              >
                Explore
              </Button>
            </Link>

            <Link href="/partner">
              <Button
                size="sm"
                variant="secondary"
                className="h-8 sm:h-9 rounded-full border border-white/30 bg-white/10 px-5 text-xs font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
              >
                Become Partner
              </Button>
            </Link>
          </div>

          {/* SearchBar Container */}
          <div className="relative z-30 mt-5 sm:mt-6 w-full max-w-[720px]">
            <SearchBar className="border border-white/20 bg-white/95 shadow-[0_15px_40px_rgba(0,0,0,.12)] backdrop-blur-xl" />
          </div>
        </div>
      </STContainer>
    </section>
  );
}