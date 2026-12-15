"use client";

import Image from "next/image";
import Link from "next/link";
import { Users, Disc, ShieldCheck } from "lucide-react";

type SimilarCar = {
  id: string;
  title: string;
  category: string;
  pricePerDay: number;
  transmission: string;
  seats: number;
  image: string;
};

type SimilarCarsProps = {
  cars: SimilarCar[];
};

export default function SimilarCars({ cars }: SimilarCarsProps) {
  if (!cars || cars.length === 0) return null;

  return (
    <div className="py-12 border-t border-[#ECE7DE]">
      <h3 className="font-serif text-2xl font-bold text-[#0F3040]">
        Véhicules Similaires
      </h3>
      <p className="mt-1 text-xs text-gray-500">
        D'autres options adaptées à vos déplacements dans la région.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <Link
            key={car.id}
            href={`/cars/${car.id}`}
            className="group overflow-hidden rounded-3xl border border-[#ECE7DE] bg-white transition hover:shadow-xl"
          >
            <div className="relative h-48 w-full overflow-hidden bg-[#F8F6F3]">
              <Image
                src={car.image}
                alt={car.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-[#0F3040]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                {car.category}
              </span>
            </div>

            <div className="p-5">
              <h4 className="font-serif text-lg font-bold text-[#0F3040] group-hover:text-[#C9956B] transition">
                {car.title}
              </h4>

              <div className="mt-3 flex items-center gap-4 text-xs font-medium text-gray-500">
                <span className="flex items-center gap-1">
                  <Disc size={14} className="text-[#C9956B]" /> {car.transmission}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={14} className="text-[#C9956B]" /> {car.seats} Sièges
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#ECE7DE] pt-4">
                <div>
                  <span className="font-serif text-xl font-bold text-[#0F3040]">
                    {car.pricePerDay} MAD
                  </span>
                  <span className="text-xs text-gray-400"> / jour</span>
                </div>
                <span className="text-xs font-bold text-[#C9956B] group-hover:underline">
                  Voir détails →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}