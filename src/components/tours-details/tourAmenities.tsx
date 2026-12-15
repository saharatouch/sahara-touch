"use client";

import {
  ShieldCheck,
  Coffee,
  Car,
  UserCheck,
  Wifi,
  Camera,
  Map,
  Users,
} from "lucide-react";

type AmenityItem = {
  icon: any;
  label: string;
  included: boolean;
};

type TourAmenitiesProps = {
  includedServices?: string[];
};

export default function TourAmenities({ includedServices }: TourAmenitiesProps) {
  const defaultAmenities: AmenityItem[] = [
    { icon: Car, label: "Transport 4x4 A/C", included: true },
    { icon: UserCheck, label: "Guide Accompagnateur", included: true },
    { icon: Coffee, label: "Repas & Thè Sahraoui", included: true },
    { icon: ShieldCheck, label: "Assurance Voyageur", included: true },
    { icon: Camera, label: "Arrêts Photos & Vues", included: true },
    { icon: Wifi, label: "Connexion 4G à bord", included: true },
    { icon: Map, label: "Carte & Itinéraire Prévu", included: true },
    { icon: Users, label: "Petit groupe (Max 6)", included: true },
  ];

  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-xl font-bold text-[#0F3040] mb-6">Ce qui est inclus dans le circuit</h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {defaultAmenities.map((item, idx) => {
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