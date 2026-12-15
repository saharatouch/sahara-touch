"use client";

import { ShieldCheck, MapPin, Wifi, AirVent, LifeBuoy, Snowflake, Car, Radio } from "lucide-react";

export default function TransportAmenities() {
  const amenities = [
    { icon: AirVent, label: "Climatisation Bi-Zone" },
    { icon: ShieldCheck, label: "Assurance Tous Risques" },
    { icon: MapPin, label: "GPS intégré Sahara" },
    { icon: LifeBuoy, label: "Assistance 24/7" },
    { icon: Snowflake, label: "Glacière de Voyage" },
    { icon: Radio, label: "Radio Bluetooth / USB" },
    { icon: Car, label: "Transmission 4x4 Réducteur" },
    { icon: Wifi, label: "Routeur Wi-Fi (Sur demande)" },
  ];

  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-xl font-bold text-[#0F3040] mb-6">Équipements & Inclusions</h3>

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