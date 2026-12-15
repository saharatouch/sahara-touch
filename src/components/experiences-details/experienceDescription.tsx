"use client";

import { Sparkles, CheckCircle2, ShieldAlert } from "lucide-react";

type ExperienceDescriptionProps = {
  description?: string;
  highlights?: string[];
  requirements?: string[];
};

export default function ExperienceDescription({
  description,
  highlights = [
    "Encadrement par un moniteur professionnel diplômé",
    "Équipement complet fourni (Casque, gants, lunettes)",
    "Thé sahraoui traditionnellement préparé sur le sable",
    "Session photo gratuite au coucher du soleil",
  ],
  requirements = [
    "Âge minimum: 16 ans pour piloter, 6 ans pour passager",
    "Tenue confortable recommandée (chaussures fermées)",
    "Permis de conduire non obligatoire (encadrement sécurisé)",
  ],
}: ExperienceDescriptionProps) {
  return (
    <div className="flex flex-col gap-8 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <div>
        <h2 className="text-xl font-bold text-[#0F3040] sm:text-2xl">À propos de cette activité</h2>
        <p className="mt-3 leading-relaxed text-gray-600 sm:text-base">
          {description ||
            "Vivez une aventure palpitante au cœur des dunes. Que vous soyez amateur de sensations fortes ou à la recherche d'un moment de détente culturelle, cette expérience vous offre un souvenir inoubliable avec des guides locaux expérimentés."}
        </p>
      </div>

      <hr className="border-[#ECE7DE]" />

      <div>
        <h3 className="text-lg font-bold text-[#0F3040] mb-4 flex items-center gap-2">
          <Sparkles className="text-[#C9956B]" size={20} />
          <span>Ce qui vous attend</span>
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {highlights.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0 text-[#C9956B]" />
              <span className="text-sm font-medium text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-[#ECE7DE]" />

      <div>
        <h3 className="text-lg font-bold text-[#0F3040] mb-4 flex items-center gap-2">
          <ShieldAlert className="text-[#C9956B]" size={20} />
          <span>Conditions & Recommandations</span>
        </h3>
        <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 font-medium">
          {requirements.map((req, idx) => (
            <li key={idx}>{req}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}