"use client";

import { Compass, Clock, MapPin, CheckCircle2 } from "lucide-react";

type TourDescriptionProps = {
  description?: string;
  highlights?: string[];
  itinerary?: { dayOrStep: string; title: string; desc: string }[];
};

export default function TourDescription({
  description,
  highlights = [
    "Guide local professionnel et expérimenté",
    "Déjeuner traditionnel dans le désert inclus",
    "Transport privé A/C aller-retour",
    "Accès aux sites historiques & panoramas",
  ],
  itinerary = [
    {
      dayOrStep: "Étape 1",
      title: "Départ & Traversée des Dunes",
      desc: "Départ le matin en 4x4 vers les grandes dunes avec arrêts photos panoramiques.",
    },
    {
      dayOrStep: "Étape 2",
      title: "Déjeuner Sahraoui & Pause Thé",
      desc: "Pause gourmande sous une tente nomade traditionnelle au cœur du désert.",
    },
    {
      dayOrStep: "Étape 3",
      title: "Coucher de Soleil & Retour",
      desc: "Observation du coucher de soleil sur les crêtes de sable puis retour en ville.",
    },
  ],
}: TourDescriptionProps) {
  return (
    <div className="flex flex-col gap-8 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      {/* Overview Section */}
      <div>
        <h2 className="text-xl font-bold text-[#0F3040] sm:text-2xl">Aperçu du Circuit</h2>
        <p className="mt-3 leading-relaxed text-gray-600 sm:text-base">
          {description ||
            "Découvrez les merveilles de la région à travers un circuit guidé authentique. Laissez-vous transporter par des paysages spectaculaires بين التلال والرمال الذهبيه، مع خدمات ممتازة تضمن لك رحلة لا تُنسى."}
        </p>
      </div>

      <hr className="border-[#ECE7DE]" />

      {/* Highlights */}
      <div>
        <h3 className="text-lg font-bold text-[#0F3040] mb-4">Points Forts de l'Expérience</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {highlights.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0 text-[#C9956B]" />
              <span className="text-sm font-medium text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Itinerary */}
      {itinerary.length > 0 && (
        <>
          <hr className="border-[#ECE7DE]" />
          <div>
            <h3 className="text-lg font-bold text-[#0F3040] mb-6 flex items-center gap-2">
              <Compass className="text-[#C9956B]" size={22} />
              <span>Programme & Itinéraire</span>
            </h3>

            <div className="relative border-l-2 border-[#C9956B]/30 pl-6 space-y-6 ml-3">
              {itinerary.map((step, idx) => (
                <div key={idx} className="relative">
                  {/* Dot */}
                  <span className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 border-[#C9956B] bg-white" />
                  <span className="text-xs font-bold text-[#C9956B] uppercase tracking-wider">
                    {step.dayOrStep}
                  </span>
                  <h4 className="text-base font-bold text-[#0F3040] mt-0.5">{step.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}