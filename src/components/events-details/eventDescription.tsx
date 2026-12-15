"use client";

import { Sparkles, CheckCircle2 } from "lucide-react";

type EventDescriptionProps = {
  description?: string;
  highlights?: string[];
};

export default function EventDescription({
  description = "Le Mousseum International des Cultures Nomades est un rendez-vous annuel majeur célébrant le patrimoine, les traditions et les arts de la vie nomade.",
  highlights = [
    "Rencontres des tribus nomades du Sahara",
    "Exposition d'artisanat traditionnel sahraoui",
    "Spectacles musicaux et poésie Hassanie",
    "Démonstrations de Fantasia et de fauconnerie",
    "Conférences sur le patrimoine culturel du désert",
  ],
}: EventDescriptionProps) {
  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <div>
        <h2 className="text-xl font-bold text-[#0F3040] sm:text-2xl">À propos de l'événement</h2>
        <p className="mt-3 leading-relaxed text-gray-600 sm:text-base">
          {description}
        </p>
      </div>

      {highlights && highlights.length > 0 && (
        <>
          <hr className="border-[#ECE7DE]" />
          <div>
            <h3 className="text-lg font-bold text-[#0F3040] mb-4 flex items-center gap-2">
              <Sparkles className="text-[#C9956B]" size={20} />
              <span>Temps forts de l'événement</span>
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-[#C9956B]" />
                  <span className="text-sm font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}