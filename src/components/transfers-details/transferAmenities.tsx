"use client";

import { Fuel, Gauge, Users, Car, Disc, Shield, Wind, Radio, Navigation } from "lucide-react";

type CarSpecsProps = {
  transmission: string; // Automatic / Manual
  fuelType: string;     // Diesel / Gasoline / Hybrid / Electric
  seats: number;
  doors: number;
  mileage: string;      // Unlimited / 200km/day
  features?: string[];
};

export default function CarsAmenities({
  transmission,
  fuelType,
  seats,
  doors,
  mileage,
  features = ["GPS Nav", "Bluetooth", "Caméra de recul", "Régulateur de vitesse", "Climatisation Bi-zone"],
}: CarSpecsProps) {
  const mainSpecs = [
    { label: "Transmission", value: transmission, icon: Disc },
    { label: "Carburant", value: fuelType, icon: Fuel },
    { label: "Passagers", value: `${seats} Places`, icon: Users },
    { label: "Portes", value: `${doors} Portes`, icon: Car },
    { label: "Kilométrage", value: mileage, icon: Gauge },
  ];

  return (
    <div className="space-y-8 py-8 border-b border-[#ECE7DE]">
      {/* Dynamic Specs Grid */}
      <div>
        <h3 className="font-serif text-xl font-bold text-[#0F3040]">Fiche Technique</h3>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {mainSpecs.map((spec, idx) => {
            const Icon = spec.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7DE] bg-[#F8F6F3]/50 p-4 text-center"
              >
                <Icon size={22} className="text-[#C9956B]" />
                <span className="mt-2 text-[11px] font-medium uppercase tracking-wider text-gray-400">
                  {spec.label}
                </span>
                <span className="mt-0.5 text-xs font-bold text-[#0F3040]">
                  {spec.value}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Equipment List */}
      <div>
        <h3 className="font-serif text-xl font-bold text-[#0F3040]">Équipements & Options</h3>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {features.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs font-medium text-[#0F3040]">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5EFE8] text-[#C9956B]">
                ✓
              </div>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}