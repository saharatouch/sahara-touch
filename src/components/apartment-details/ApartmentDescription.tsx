"use client";

import { MapPin, Sparkles, ShieldCheck, Zap } from "lucide-react";

type ApartmentDescriptionProps = {
  description: string | null;
};

export default function ApartmentDescription({
  description,
}: ApartmentDescriptionProps) {
  const highlights = [
    {
      icon: <MapPin className="text-[#C9956B]" size={20} />,
      title: "Prime Location",
      desc: "Close to city hotspots, local markets & dining.",
    },
    {
      icon: <Sparkles className="text-[#C9956B]" size={20} />,
      title: "Luxury Interior",
      desc: "Handcrafted details with premium furnishings.",
    },
    {
      icon: <ShieldCheck className="text-[#C9956B]" size={20} />,
      title: "Verified Quality",
      desc: "Personally inspected for comfort and safety.",
    },
    {
      icon: <Zap className="text-[#C9956B]" size={20} />,
      title: "Instant Confirmation",
      desc: "Seamless booking with immediate confirmation.",
    },
  ];

  return (
    <section className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#0F3040]">
          About this stay
        </h2>
        <div className="mt-4 space-y-4 text-base sm:text-lg leading-relaxed text-gray-600">
          <p>
            {description ??
              "A thoughtfully prepared stay for guests who value comfort, calm, and an authentic sense of place."}
          </p>
          <p>
            Carefully curated for travelers seeking refinement, comfort, and authentic Sahrawi hospitality in{" "}
            <span className="font-semibold text-[#C9956B]">
              Laayoune, Southern Morocco
            </span>.
          </p>
        </div>
      </div>

      {/* HIGHLIGHT CARDS */}
      <div className="grid gap-4 sm:grid-cols-2">
        {highlights.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 rounded-2xl border border-[#ECE7DE] bg-white p-5 shadow-sm transition hover:border-[#C9956B]/50 hover:shadow-md"
          >
            <div className="rounded-xl bg-[#F8F6F3] p-3">{item.icon}</div>
            <div>
              <h3 className="font-semibold text-[#0F3040]">{item.title}</h3>
              <p className="mt-1 text-xs sm:text-sm text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}