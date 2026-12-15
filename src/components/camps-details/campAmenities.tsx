"use client";

import {
  Coffee,
  Wifi,
  Flame,
  SunMedium,
  Bath,
  Utensils,
  Car,
  Music,
} from "lucide-react";

type AmenityItem = {
  icon: any;
  label: string;
};

export default function CampAmenities() {
  const amenities: AmenityItem[] = [
    { icon: Utensils, label: "Dîner & Petit Déjeuner" },
    { icon: Flame, label: "Feu de Camp & Thé" },
    { icon: Bath, label: "Sanitaires & Douche" },
    { icon: SunMedium, label: "Électricité Solaires" },
    { icon: Music, label: "Soirée Musique Sahraouie" },
    { icon: Wifi, label: "Wifi au Restaurant" },
    { icon: Car, label: "Parking Sécurisé 4x4" },
    { icon: Coffee, label: "Service à Thé 24/7" },
  ];

  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-xl font-bold text-[#0F3040] mb-6">Équipements & Services du Camp</h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {amenities.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3.5 rounded-2xl border border-[#ECE7DE]/60 bg-[#F2EDE4]/30 p-4 transition hover:bg-[#F2EDE4]/80"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F3040] text-[#C9956B]">
                <Icon size={20} />
              </div>
              <span className="text-sm font-semibold text-[#0F3040]">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}