import Link from "next/link";
import { ArrowRight } from "lucide-react";

import STContainer from "@/components/shared/STContainer";


export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] py-12 sm:py-16 md:py-20">
      {/* Background Lights */}
      <div className="absolute left-0 top-0 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-[#C9956B]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-72 w-72 sm:h-[420px] sm:w-[420px] rounded-full bg-[#C9956B]/10 blur-3xl pointer-events-none" />

      <STContainer>
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[36px] bg-[#111111] px-5 py-10 sm:px-10 sm:py-16 text-center text-white shadow-2xl">
          {/* Radial Light Effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#C9956B25,transparent_50%)] pointer-events-none" />

          <div className="relative mx-auto max-w-3xl">
            {/* Badge */}
            <span className="inline-flex rounded-full border border-[#C9956B]/40 bg-[#C9956B]/10 px-3.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#D8B67A] backdrop-blur-md">
              Start Your Journey
            </span>

            {/* Title - Pro Modern Font */}
            <h2
              className={`mt-4 sm:mt-6 text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.2] text-white ${"font-sans"}`}
            >
              Discover Southern Morocco <br className="hidden sm:inline" />
              <span className="sm:hidden"> </span>Like Never Before
            </h2>

            {/* Subtitle */}
            <p className="mx-auto mt-3 sm:mt-5 max-w-xl text-xs sm:text-base leading-relaxed text-white/75">
              Book premium apartments, luxury cars, authentic experiences and airport transfers with one trusted platform.
            </p>

            {/* Buttons */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/search"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C9956B] px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8865E]"
              >
                <span>Explore Now</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/partner"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-medium text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
              >
                Become Partner
              </Link>
            </div>
          </div>
        </div>
      </STContainer>
    </section>
  );
}