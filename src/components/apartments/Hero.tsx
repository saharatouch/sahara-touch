import SearchBar from "@/components/search/SearchBar";
import STContainer from "@/components/shared/STContainer";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[620px] overflow-hidden">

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

      <STContainer className="relative z-10 flex h-full flex-col items-center justify-center">

        <div className="max-w-4xl text-center">

          <span
            className="
              inline-flex
              rounded-full
              border
              border-white/20
              bg-white/10
              px-5
              py-2
              text-sm
              font-semibold
              tracking-wide
              text-white
              backdrop-blur-md
            "
          >
            SAHARA TOUCH STAYS
          </span>

          <h1
            className="
              mt-6
              text-5xl
              font-bold
              leading-tight
              text-white
              drop-shadow-lg
              lg:text-7xl
            "
          >
            Find your perfect stay
          </h1>

          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-lg
              leading-8
              text-white/90
            "
          >
            Discover premium apartments,
            luxury villas and authentic
            desert camps across Southern Morocco.
          </p>

        </div>

        <div className="mt-14 w-full max-w-5xl">
          <SearchBar />
        </div>

      </STContainer>

    </section>
  );
}