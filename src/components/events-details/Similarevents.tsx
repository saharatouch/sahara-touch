"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Tag } from "lucide-react";

type EventItem = {
  id: string;
  title: string;
  location: string;
  price: string | number;
  rating: number;
  category: string;
  image: string;
};

type SimilarEventsProps = {
  events?: EventItem[];
};

export default function SimilarEvents({ events }: SimilarEventsProps) {
  const displayEvents = events || [
    {
      id: "evt-2",
      title: "Festival du Film du Sahara",
      location: "Palais des Congrès, Laâyoune",
      price: "Gratuit",
      rating: 4.8,
      category: "Cinéma",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "evt-3",
      title: "Marathon des Sables - Étape Laâyoune",
      location: "Dunes de Sakia El Hamra",
      price: "Sur Inscription",
      rating: 5.0,
      category: "Sport",
      image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-[#0F3040] mb-6">Autres Événements à Venir</h3>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayEvents.map((item) => (
          <Link
            key={item.id}
            href={`/events/${item.id}`}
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
                <Tag size={12} className="text-[#C9956B]" />
                {item.category}
              </span>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin size={14} className="text-[#C9956B]" />
                  {item.location}
                </span>
                <span className="flex items-center gap-1 font-bold text-[#0F3040]">
                  <Star size={14} className="fill-[#C9956B] text-[#C9956B]" />
                  {item.rating}
                </span>
              </div>

              <h4 className="mt-2 text-base font-bold text-[#0F3040] line-clamp-1 transition group-hover:text-[#C9956B]">
                {item.title}
              </h4>

              <div className="mt-4 flex items-baseline justify-between border-t border-[#ECE7DE] pt-3">
                <span className="text-xs text-gray-500">Tarif</span>
                <span className="text-sm font-extrabold text-[#0F3040]">
                  {typeof item.price === "number" ? `${item.price} MAD` : item.price}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}