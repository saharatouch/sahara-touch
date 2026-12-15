"use client";

import { Flame, Moon, Sparkles, CheckCircle2 } from "lucide-react";

type TentOption = {
  title: string;
  capacity: string;
  features: string;
};

type CampDescriptionProps = {
  description?: string;
  highlights?: string[];
  tentOptions?: TentOption[];
};

export default function CampDescription({
  description,
  highlights = [
    "Dîner traditionnel Sahraoui autour du feu de camp",
    "Animation musicale et folklore حساني",
    "Petit déjeuner traditionnel offert le matin",
    "Lits confortables et sanitaires privés/propres",
  ],
  tentOptions = [
    {
      title: "Tente Luxe Royale",
      capacity: "2 à 3 Personnes",
      features: "Lit King Size, Salle de bain privée, Coin salon & Climatisation",
    },
    {
      title: "Tente Nomade Traditionnelle",
      capacity: "2 à 4 Personnes",
      features: "Décoration authentique, Lits individuels confortables, Vue sur dunes",
    },
  ],
}: CampDescriptionProps) {
  return (
    <div className="flex flex-col gap-8 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      {/* Overview Section */}
      <div>
        <h2 className="text-xl font-bold text-[#0F3040] sm:text-2xl">À propos du Bivouac</h2>
        <p className="mt-3 leading-relaxed text-gray-600 sm:text-base">
          {description ||
            "Vivez une immersion totale au cœur du désert. Nos tentes allient le charme authentique du nomade sahraoui au confort moderne. Profitez d'une nuit calme sous un ciel étoilé spectaculaire et d'une ambiance chaleureuse autour du feu."}
        </p>
      </div>

      <hr className="border-[#ECE7DE]" />

      {/* Highlights */}
      <div>
        <h3 className="text-lg font-bold text-[#0F3040] mb-4 flex items-center gap-2">
          <Sparkles className="text-[#C9956B]" size={20} />
          <span>L'Expérience au Camp</span>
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

      {/* Tent Types */}
      {tentOptions.length > 0 && (
        <>
          <hr className="border-[#ECE7DE]" />
          <div>
            <h3 className="text-lg font-bold text-[#0F3040] mb-4 flex items-center gap-2">
              <Flame className="text-[#C9956B]" size={20} />
              <span>Types de Tentes Disponibles</span>
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {tentOptions.map((tent, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 p-5 transition hover:bg-[#F2EDE4]/60"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-[#0F3040]">{tent.title}</h4>
                    <span className="rounded-full bg-[#0F3040]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0F3040]">
                      {tent.capacity}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-gray-600 leading-relaxed">{tent.features}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}