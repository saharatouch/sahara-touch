"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Compass } from "lucide-react";

type ExperienceCard = {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  duration: string;
  image: string;
};

type SimilarExperiencesProps = {
  experiences?: ExperienceCard[];
};

export default function Similarexperiences({
  experiences = [
    {
      id: "exp-2",
      title: "Randonnée Chameau au Coucher du Soleil",
      location: "Dunes de Laâyoune",
      price: 200,
      rating: 4.8,
      duration: "1.5 Heure",
      image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "exp-3",
      title: "Session Sandboarding & Glisse sur Sable",
      location: "Grande Dune",
      price: 150,
      rating: 4.9,
      duration: "2 Heures",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    },
  ],
}: SimilarExperiencesProps) {
  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-[#0F3040] mb-6">Activités Similaires</h3>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {experiences.map((item) => (
          <Link
            key={item.id}
            href={`/experiences/${item.id}`}
            className="group overflow-hidden rounded-3xl border border-[#ECE7DE] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative h-52 w-full overflow-hidden bg-[#F2EDE4]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#0F3040] backdrop-blur-md">
                <Compass size={12} className="text-[#C9956B]" />
                {item.duration}
              </span>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1">
                  <MapPin size={14} className="text-[#C9956B]" />
                  {item.location}
                </span>
                <span className="flex items-center gap-1 font-bold text-[#0F3040]">
                  <Star size={14} className="fill-[#C9956B] text-[#C9956B]" />
                  {item.rating}
                </span>
              </div>

              <h4 className="mt-2 text-base font-bold text-[#0F3040] line-clamp-1 group-hover:text-[#C9956B] transition">
                {item.title}
              </h4>

              <div className="mt-4 flex items-baseline justify-between border-t border-[#ECE7DE] pt-3">
                <span className="text-xs text-gray-500">À partir de</span>
                <div>
                  <span className="text-lg font-extrabold text-[#0F3040]">{item.price}</span>
                  <span className="text-xs font-bold text-[#C9956B] ml-1">DH / pers.</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}