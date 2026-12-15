"use client";

import { Sparkles, CheckCircle2, ShieldCheck, Plane, Clock, UserCheck, Luggage } from "lucide-react";

type TransferDescriptionProps = {
  description?: string;
  features?: string[];
};

export default function TransferDescription({
  description,
  features = [
    "Accueil VIP personnalisable avec pancarte au nom du passager",
    "Suivi en temps réel de votre vol (pas de frais en cas de retard)",
    "Chauffeur professionnel bilingue et expérimenté",
    "Assistance pour le chargement et déchargement des bagages",
    "Véhicule récent, climatisé et désinfecté avant chaque trajet",
  ],
}: TransferDescriptionProps) {
  return (
    <div className="flex flex-col gap-8 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <div>
        <h2 className="text-xl font-bold text-[#0F3040] sm:text-2xl">Détails du Service de Transfert</h2>
        <p className="mt-3 leading-relaxed text-gray-600 sm:text-base">
          {description ||
            "Voyagez en toute sérénité dès votre arrivée à l'Aéroport Hassan I de Laâyoune. Un chauffeur privé vous attendra à la sortie du terminal pour vous conduire directement à votre hôtel, résidence ou campement dans un véhicule grand confort."}
        </p>
      </div>

      <hr className="border-[#ECE7DE]" />

      <div>
        <h3 className="text-lg font-bold text-[#0F3040] mb-4 flex items-center gap-2">
          <Sparkles className="text-[#C9956B]" size={20} />
          <span>Ce qui est inclus dans le prix</span>
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {features.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-[#C9956B]" />
              <span className="text-sm font-medium text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-[#ECE7DE]" />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 p-4 text-center">
          <Clock size={22} className="text-[#C9956B] mb-1" />
          <span className="text-xs text-gray-500 font-medium">Attente offerte</span>
          <span className="text-sm font-bold text-[#0F3040] mt-1">60 Min.</span>
        </div>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 p-4 text-center">
          <Luggage size={22} className="text-[#C9956B] mb-1" />
          <span className="text-xs text-gray-500 font-medium">Bagages</span>
          <span className="text-sm font-bold text-[#0F3040] mt-1">Gratuits</span>
        </div>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 p-4 text-center">
          <UserCheck size={22} className="text-[#C9956B] mb-1" />
          <span className="text-xs text-gray-500 font-medium">Chauffeur</span>
          <span className="text-sm font-bold text-[#0F3040] mt-1">Privé Pro</span>
        </div>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 p-4 text-center">
          <Plane size={22} className="text-[#C9956B] mb-1" />
          <span className="text-xs text-gray-500 font-medium">Suivi Vol</span>
          <span className="text-sm font-bold text-[#0F3040] mt-1">Inclus</span>
        </div>
      </div>
    </div>
  );
}