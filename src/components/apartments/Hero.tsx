import SearchBar from "@/components/search/SearchBar";
import STContainer from "@/components/shared/STContainer";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[480px] sm:h-[540px] overflow-hidden">
      {/* Background */}
      <Image
        src="/images/categories/stay.png"
        alt="Luxury Stay"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <STContainer className="relative z-10 flex h-full flex-col items-center justify-center pt-2 pb-4">
        <div className="max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-white backdrop-blur-md">
            SAHARA TOUCH STAYS
          </span>

          <h1 className="mt-4 text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white drop-shadow-lg">
            Find your perfect stay
          </h1>

          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-white/90">
            Discover premium apartments, luxury villas and authentic desert camps across Laayoune and Southern Morocco.
          </p>
        </div>

        {/* SearchBar مع تقليص المسافة العلوية */}
        <div className="mt-6 sm:mt-8 w-full max-w-5xl">
          <SearchBar />
        </div>
      </STContainer>
    </section>
  );
}