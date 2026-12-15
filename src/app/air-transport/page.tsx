"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plane, Compass, ShieldCheck, Clock, ArrowRight, MapPin } from "lucide-react";

interface FlightOption {
  id: string;
  title: string;
  category: "Private Jet" | "Helicopter" | "Hot Air Balloon";
  origin: string;
  destination: string;
  duration: string;
  capacity: string;
  priceStart: string;
  image: string;
  featured?: boolean;
}

const flightServices: FlightOption[] = [
  {
    id: "marrakech-zagora-jet",
    title: "Marrakech to Sahara Private Charter",
    category: "Private Jet",
    origin: "Marrakech (RAK)",
    destination: "Zagora (OZG)",
    duration: "45 mins",
    capacity: "Up to 8 Passengers",
    priceStart: "€2,400",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "merzouga-heli-tour",
    title: "Merzouga Dunes Scenic Helicopter Flight",
    category: "Helicopter",
    origin: "Erfoud / Merzouga",
    destination: "Erg Chebbi Dunes",
    duration: "30 mins",
    capacity: "Up to 5 Passengers",
    priceStart: "€850",
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "casablanca-dakhla-charter",
    title: "Casablanca to Dakhla Coastal Express",
    category: "Private Jet",
    origin: "Casablanca (CMN)",
    destination: "Dakhla (VIL)",
    duration: "2 hrs 10 mins",
    capacity: "Up to 12 Passengers",
    priceStart: "€4,200",
    image: "https://images.unsplash.com/photo-1519074069444-1ba4e60155b5?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function AirTransportPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredServices =
    selectedCategory === "All"
      ? flightServices
      : flightServices.filter((s) => s.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#1A1F26] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#C9956B]/30 bg-[#C9956B]/10 text-[#C9956B] text-xs font-semibold tracking-widest uppercase mb-4">
          <Plane size={14} /> Luxury Aviation
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Sahara Air Transport & Charters
        </h1>
        <p className="max-w-2xl mx-auto text-gray-300 text-sm sm:text-base">
          Elevate your Moroccan journey with private jet transfers, desert helicopter tours, and custom aerial itineraries.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto mb-10 flex justify-center gap-2 flex-wrap">
        {["All", "Private Jet", "Helicopter", "Hot Air Balloon"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
              selectedCategory === cat
                ? "bg-[#C9956B] text-white shadow-lg"
                : "border border-white/10 bg-white/5 text-gray-300 hover:border-[#C9956B]/50 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="group relative flex flex-col rounded-3xl border border-white/10 bg-[#2C323A]/40 overflow-hidden shadow-2xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#C9956B]/40"
          >
            {/* Image Container */}
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1F26] via-transparent to-black/20" />
              <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
                {service.category}
              </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#C9956B] transition-colors">
                  {service.title}
                </h3>

                <div className="space-y-2 mb-6 text-xs text-gray-300">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-[#C9956B]" />
                    <span>
                      <strong>Route:</strong> {service.origin} → {service.destination}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-[#C9956B]" />
                    <span>
                      <strong>Duration:</strong> {service.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[#C9956B]" />
                    <span>
                      <strong>Capacity:</strong> {service.capacity}
                    </span>
                  </div>
                </div>
              </div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-gray-400">Starting from</span>
                  <span className="text-lg font-bold text-[#C9956B]">{service.priceStart}</span>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#C9956B] hover:text-white"
                >
                  Request Quote <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Booking Banner */}
      <div className="max-w-7xl mx-auto mt-16 rounded-3xl border border-white/10 bg-gradient-to-r from-[#2C323A]/80 to-[#1A1F26] p-8 md:p-12 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Need a Bespoke Flight Plan?</h2>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
            Our concierge aviation team arranges tailored private flights,VIP airport tarmac transfers, and emergency flight charters across Morocco.
          </p>
        </div>
        <Link
          href="/contact?type=air-concierge"
          className="shrink-0 rounded-full bg-[#C9956B] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:bg-[#B8865E]"
        >
          Contact Aviation Concierge
        </Link>
      </div>
    </main>
  );
}