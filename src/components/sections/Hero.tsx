import SearchBar from "@/components/search/SearchBar"
import STContainer from "@/components/shared/STContainer"
import { cn } from "@/lib/utils"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FBF7F2] via-white to-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(201,149,107,0.18),transparent)]"
      />

      <STContainer className="relative py-16 sm:py-24 lg:py-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center rounded-full border border-[#C9956B]/30 bg-[#C9956B]/10 px-3 py-1 text-xs font-medium tracking-wide text-[#9A6B3F] sm:text-sm">
            Southern Morocco, simplified
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Discover Southern Morocco
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg sm:leading-8">
            Book apartments, rental cars, airport transfers and local
            experiences in one place.
          </p>

          <div className="mt-8 w-full max-w-4xl sm:mt-10">
            <SearchBar
              className={cn(
                "gap-2 overflow-hidden rounded-2xl border border-black/8 bg-white p-2 shadow-[0_6px_20px_rgba(0,0,0,0.1)]",
                "sm:gap-0 sm:rounded-full sm:p-1.5",
                "[&_input]:h-12 [&_input]:rounded-xl [&_input]:border-0 [&_input]:bg-transparent [&_input]:shadow-none [&_input]:focus-visible:border-transparent [&_input]:focus-visible:ring-0",
                "[&_select]:h-12 [&_select]:rounded-xl [&_select]:border-0 [&_select]:bg-transparent [&_select]:shadow-none [&_select]:focus-visible:border-transparent [&_select]:focus-visible:ring-0",
                "[&_button]:h-12 [&_button]:rounded-xl [&_button]:px-6 sm:[&_button]:rounded-full",
                "sm:[&>div:first-child]:border-r sm:[&>div:first-child]:border-border/50 sm:[&>div:first-child]:pr-1",
                "sm:[&>div:nth-child(2)]:border-r sm:[&>div:nth-child(2)]:border-border/50 sm:[&>div:nth-child(2)]:pr-1"
              )}
            />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:mt-20 sm:grid-cols-4 sm:gap-4">
          {[
            { label: "Apartments", value: "120+" },
            { label: "Rental Cars", value: "80+" },
            { label: "Transfers", value: "24/7" },
            { label: "Experiences", value: "50+" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border/60 bg-white/70 px-4 py-5 text-center shadow-sm backdrop-blur-sm"
            >
              <p className="text-xl font-semibold text-foreground sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </STContainer>
    </section>
  )
}
