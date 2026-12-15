"use client";

import { MapPin, Shield, Ticket, Wifi, Coffee, Volume2, ParkingCircle, Info } from "lucide-react";

type EventAmenitiesProps = {
  venueType?: string;      // Indoor / Outdoor / Hybrid
  organizer?: string;
  targetAudience?: string; // All ages / Adults / Families
  features?: string[];
};

export default function EventAmenities({
  venueType = "Plein air (Outdoor)",
  organizer = "Association Sahara Culture",
  targetAudience = "Tout public & Familles",
  features = ["Parking gratuit", "Espace Restauration", "Accès Personnes à Mobilité Réduite", "Sécurité 24/7", "Zone Photo & VIP"],
}: EventAmenitiesProps) {
  const mainSpecs = [
    { label: "Type de Lieu", value: venueType, icon: MapPin },
    { label: "Organisateur", value: organizer, icon: Shield },
    { label: "Public Cible", value: targetAudience, icon: Info },
  ];

  return (
    <div className="space-y-8 py-8 border-b border-[#ECE7DE]">
      {/* Informative Grid */}
      <div>
        <h3 className="font-serif text-xl font-bold text-[#0F3040]">Informations Pratiques</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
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

      {/* Services and Facilities */}
      {features && features.length > 0 && (
        <div>
          <h3 className="font-serif text-xl font-bold text-[#0F3040]">Services & Commodités sur Place</h3>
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
      )}
    </div>
  );
}