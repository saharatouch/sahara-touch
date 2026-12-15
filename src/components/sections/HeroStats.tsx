import {
  Star,
  Building2,
  Car,
  Users,
} from "lucide-react";


const stats = [
  {
    icon: Star,
    value: "4.9",
    label: "Guest Rating",
  },
  {
    icon: Building2,
    value: "500+",
    label: "Verified Stays",
  },
  {
    icon: Car,
    value: "200+",
    label: "Rental Cars",
  },
  {
    icon: Users,
    value: "10K+",
    label: "Happy Travelers",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-8 sm:mt-12 grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="group rounded-2xl sm:rounded-3xl border border-white/20 bg-white/10 p-4 sm:p-6 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 shadow-sm"
          >
            <div className="mx-auto mb-2.5 sm:mb-3.5 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-white/15 transition-transform duration-300 group-hover:scale-110">
              <Icon
                size={20}
                className="text-[#E6C48A] sm:w-[22px] sm:h-[22px]"
              />
            </div>

            <h3
              className={`text-xl sm:text-3xl font-extrabold text-white tracking-tight ${"font-sans"}`}
            >
              {item.value}
            </h3>

            <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs md:text-sm font-medium text-white/80">
              {item.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}