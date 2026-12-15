"use client";

import { Sparkles, CheckCircle2, ShieldAlert, Car, Fuel, Users, Gauge } from "lucide-react";

type TransportDescriptionProps = {
  description?: string;
  specs?: {
    seats?: number;
    fuel?: string;
    transmission?: string;
    mileage?: string;
  };
  conditions?: string[];
};

export default function TransportDescription({
  description,
  specs = {
    seats: 7,
    fuel: "Diesel",
    transmission: "Automatique 4WD",
    mileage: "Illimité",
  },
  conditions = [
    "Âge minimum du conducteur : 21 ans",
    "Permis de conduire valide depuis plus de 2 ans",
    "Caution obligatoire restituée à la fin de la location",
    "Assurance tous risques avec franchise incluse",
  ],
}: TransportDescriptionProps) {
  return (
    <div className="flex flex-col gap-8 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <div>
        <h2 className="text-xl font-bold text-[#0F3040] sm:text-2xl">Aperçu du Véhicule</h2>
        <p className="mt-3 leading-relaxed text-gray-600 sm:text-base">
          {description ||
            "Profitez d'un véhicule tout-terrain puissant et parfaitement équipé pour explorer les dunes et les grands espaces de la région de Laâyoune en toute sécurité et avec un confort maximal."}
        </p>
      </div>

      <hr className="border-[#ECE7DE]" />

      <div>
        <h3 className="text-lg font-bold text-[#0F3040] mb-4 flex items-center gap-2">
          <Sparkles className="text-[#C9956B]" size={20} />
          <span>Fiche Technique</span>
        </h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 p-4 text-center">
            <Users size={22} className="text-[#C9956B] mb-1" />
            <span className="text-xs text-gray-500 font-medium">Capacité</span>
            <span className="text-sm font-bold text-[#0F3040] mt-1">{specs.seats} Places</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 p-4 text-center">
            <Fuel size={22} className="text-[#C9956B] mb-1" />
            <span className="text-xs text-gray-500 font-medium">Carburant</span>
            <span className="text-sm font-bold text-[#0F3040] mt-1">{specs.fuel}</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 p-4 text-center">
            <Car size={22} className="text-[#C9956B] mb-1" />
            <span className="text-xs text-gray-500 font-medium">Boîte</span>
            <span className="text-sm font-bold text-[#0F3040] mt-1">{specs.transmission}</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 p-4 text-center">
            <Gauge size={22} className="text-[#C9956B] mb-1" />
            <span className="text-xs text-gray-500 font-medium">Kilométrage</span>
            <span className="text-sm font-bold text-[#0F3040] mt-1">{specs.mileage}</span>
          </div>
        </div>
      </div>

      <hr className="border-[#ECE7DE]" />

      <div>
        <h3 className="text-lg font-bold text-[#0F3040] mb-4 flex items-center gap-2">
          <ShieldAlert className="text-[#C9956B]" size={20} />
          <span>Conditions de Location</span>
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {conditions.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-[#C9956B]" />
              <span className="text-sm font-medium text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}