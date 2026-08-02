import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";

import SearchBar from "@/components/search/SearchBar";
import STContainer from "@/components/shared/STContainer";
import { Button } from "@/components/ui/button";

// Font خاص غير بـ l-paragraph
const paragraphFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function Hero() {
  return (
    <section className="relative min-h-[55vh] md:min-h-[60vh] flex items-center mb-24 md:mb-36">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero.png"
          alt="Southern Morocco"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-[#F8F5F2]" />
      </div>

      <STContainer className="relative z-10 w-full pt-20 pb-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center text-white">
          
          {/* Badge */}
          <span className="mb-3 rounded-full border border-[#C9A96E]/70 bg-[#C9A96E]/10 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D8B67A] backdrop-blur-md">
            Discover Southern Morocco
          </span>

          {/* Title */}
          <h1 className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-white md:text-4xl lg:text-5xl">
            Discover the Soul of Southern Morocco
          </h1>

          {/* Description - L-font mbeddel غير هنا */}
          <p className={`mt-3 text-sm leading-relaxed text-white/90 md:text-base ${paragraphFont.className}`}>
            <span className="lg:whitespace-nowrap">
              Experience luxury accommodations, premium transportation and authentic adventures in
            </span>
            <span className="block mt-1">
              {" "}
              <span className="font-semibold text-[#D8B67A]">
                Laayoune, Southern Morocco.
              </span>
            </span>
          </p>

          {/* Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link href="/search">
              <Button
                size="sm"
                className="h-10 rounded-full bg-[#C9A96E] px-6 text-xs font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-[#b98d57]"
              >
                Explore
              </Button>
            </Link>

            <Link href="/partner">
              <Button
                size="sm"
                variant="secondary"
                className="h-10 rounded-full border border-white/30 bg-white/10 px-6 text-xs text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
              >
                Become Partner
              </Button>
            </Link>
          </div>

          {/* SearchBar */}
          <div className="relative z-30 mt-6 w-full max-w-[800px]">
            <SearchBar
              className="border border-white/20 bg-white/95 shadow-[0_15px_40px_rgba(0,0,0,.12)] backdrop-blur-xl"
            />
          </div>

        </div>
      </STContainer>
    </section>
  );
}