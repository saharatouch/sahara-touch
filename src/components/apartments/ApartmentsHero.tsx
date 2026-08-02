import StaySearchBar from "./StaySearchBar";

export default function ApartmentsHero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden">

      {/* Background */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/images/listings/stay-1.png')",
        }}
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/45" />

      {/* Gradient */}

      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-[#F8F6F3]/85" />

      {/* Luxury Blur */}

      <div className="absolute -left-44 top-24 h-[340px] w-[340px] rounded-full bg-[#C9956B]/15 blur-[140px]" />

      <div className="absolute -right-44 bottom-10 h-[340px] w-[340px] rounded-full bg-[#C9956B]/15 blur-[140px]" />

      {/* Content */}

      <div
        className="
        relative
        mx-auto
        flex
        min-h-[92vh]
        max-w-7xl
        flex-col
        items-center
        justify-center
        px-6
        pb-24
        text-center
      "
      >

        {/* Badge */}

        <span
          className="
          inline-flex
          items-center
          rounded-full
          border
          border-[#E8D0B0]
          bg-[#C9956B]/15
          px-6
          py-2.5
          text-xs
          font-semibold
          uppercase
          tracking-[0.28em]
          text-[#F3C78F]
          backdrop-blur-xl
        "
        >
          Premium Stay
        </span>

        {/* Title */}

        <h1
          className="
          mt-7
          max-w-6xl
          font-serif
          text-6xl
          font-bold
          leading-[1.05]
          tracking-tight
          text-white
          md:text-7xl
        "
        >
          Find Your Perfect Luxury Stay
        </h1>

        {/* Description */}

        <p
          className="
          mt-7
          whitespace-nowrap
          text-[19px]
          text-white/90
        "
        >
          Discover premium apartments, boutique hotels and authentic desert camps across{" "}
          <span className="font-semibold text-[#F3C78F]">
            Laayoune, Southern Morocco
          </span>
        </p>

        {/* Search */}

        <StaySearchBar />

        {/* Stats */}

        <div className="mt-14 flex flex-wrap justify-center gap-5">

          <div
            className="
            rounded-full
            border
            border-white/15
            bg-white/10
            px-6
            py-3
            text-white
            backdrop-blur-xl
          "
          >
            ⭐ 4.9 Guest Rating
          </div>

          <div
            className="
            rounded-full
            border
            border-white/15
            bg-white/10
            px-6
            py-3
            text-white
            backdrop-blur-xl
          "
          >
            🏡 250+ Premium Properties
          </div>

          <div
            className="
            rounded-full
            border
            border-white/15
            bg-white/10
            px-6
            py-3
            text-white
            backdrop-blur-xl
          "
          >
            ✓ Verified Hosts
          </div>

        </div>

        {/* Scroll */}

        <div className="absolute bottom-8">

          <div className="animate-bounce">

            <div className="flex h-12 w-7 justify-center rounded-full border border-white/35">

              <div className="mt-2 h-2 w-2 rounded-full bg-white" />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}