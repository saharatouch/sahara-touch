"use client";

import { ShieldCheck, Coffee, Camera, Users, Zap, Compass, Award, LifeBuoy } from "lucide-react";

export default function ExperienceAmenities() {
  const amenities = [
    { icon: ShieldCheck, label: "Équipement de Sécurité" },
    { icon: Compass, label: "Guide & Instructeur" },
    { icon: Coffee, label: "Thé Sahraoui Inclus" },
    { icon: Camera, label: "Photos & Vidéos HD" },
    { icon: LifeBuoy, label: "Assurance Activité" },
    { icon: Users, label: "Petits Groupes" },
    { icon: Zap, label: "Briefing de Départ" },
    { icon: Award, label: "Matériel Haut de Gamme" },
  ];

  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-xl font-bold text-[#0F3040] mb-6">Services Inclus dans l'Activité</h3>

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