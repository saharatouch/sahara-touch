"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, FileText, CheckCircle2, ShieldAlert } from "lucide-react";

type CarsDescriptionProps = {
  description: string;
  depositAmount?: number;
  minAge?: number;
  fuelPolicy?: string;
  insuranceIncluded?: string;
};

export default function CarsDescription({
  description,
  depositAmount = 5000,
  minAge = 21,
  fuelPolicy = "Même niveau à la restitution",
  insuranceIncluded = "Assurance RC & Vol basique",
}: CarsDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="space-y-8 py-8 border-b border-[#ECE7DE]">
      <div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040]">
          À propos du véhicule
        </h3>
        <div className="relative mt-3">
          <p
            className={`text-sm leading-relaxed text-gray-600 transition-all ${
              !isExpanded ? "line-clamp-4" : ""
            }`}
          >
            {description}
          </p>
          {description.length > 250 && (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-3 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#C9956B] hover:underline"
            >
              {isExpanded ? (
                <>
                  <span>Voir moins</span>
                  <ChevronUp size={15} />
                </>
              ) : (
                <>
                  <span>Lire la suite</span>
                  <ChevronDown size={15} />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-[#ECE7DE] bg-[#F8F6F3]/60 p-6 space-y-4">
        <h4 className="flex items-center gap-2 font-serif text-lg font-bold text-[#0F3040]">
          <FileText size={19} className="text-[#C9956B]" />
          Conditions de location
        </h4>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs sm:text-sm text-gray-700">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
            <div>
              <span className="font-semibold text-[#0F3040]">
                Âge minimum du conducteur:
              </span>
              <p className="text-gray-500 text-xs">
                {minAge} ans + Permis valide (min 2 ans)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <ShieldAlert size={17} className="mt-0.5 shrink-0 text-[#C9956B]" />
            <div>
              <span className="font-semibold text-[#0F3040]">
                Caution de garantie:
              </span>
              <p className="text-gray-500 text-xs">
                {depositAmount.toLocaleString()} MAD (Empreinte CB ou Espèces)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
            <div>
              <span className="font-semibold text-[#0F3040]">
                Politique de Carburant:
              </span>
              <p className="text-gray-500 text-xs">{fuelPolicy}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
            <div>
              <span className="font-semibold text-[#0F3040]">Inclus:</span>
              <p className="text-gray-500 text-xs">{insuranceIncluded}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}