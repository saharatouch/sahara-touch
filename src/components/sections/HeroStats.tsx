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
    <div className="mt-14 grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="
              group
              rounded-3xl
              border
              border-white/20
              bg-white/10
              p-6
              text-center
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-white/15
            "
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <Icon
                size={22}
                className="text-[#E6C48A]"
              />
            </div>

            <h3 className="text-3xl font-bold text-white">
              {item.value}
            </h3>

            <p className="mt-2 text-sm text-white/75">
              {item.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}