"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Ticket } from "lucide-react";

export type EventType = {
  id: string | number;
  title: string;
  category?: string;
  images: string[];
  date: string;
  location?: string;
  price: number;
  organizer?: string;
};

export default function EventCard({ event }: { event: EventType }) {
  const coverImage =
    event.images && event.images.length > 0
      ? event.images[0]
      : "/images/categories/events/hero.jpg";

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#ECE7DE] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#C9956B]/40">
      
      {/* Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2EFEA]">
        <Image
          src={coverImage}
          alt={event.title || "Event"}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Date Overlay Badge */}
        <div className="absolute top-3 left-3 rounded-xl border border-white/20 bg-black/60 px-3 py-1.5 text-center text-white backdrop-blur-md">
          <Calendar size={13} className="mx-auto text-[#F3C78F] mb-0.5" />
          <span className="text-[10px] font-semibold tracking-wider uppercase block">
            {event.date}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9956B]">
            {event.category || "Sahara Festival"}
          </span>

          <h3 className="mt-1 font-serif text-base font-medium text-[#1D1A17] line-clamp-1 group-hover:text-[#C9956B] transition-colors">
            {event.title}
          </h3>

          <div className="mt-3 flex items-center gap-1 text-xs text-[#716A63]">
            <MapPin size={13} className="text-[#C9956B]" />
            <span className="line-clamp-1">{event.location || "Dakhla Lagoon"}</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="mt-4 flex items-center justify-between border-t border-[#ECE7DE] pt-3">
          <div>
            <span className="text-[10px] text-[#716A63]">Pass Starts At</span>
            <p className="font-serif text-base font-semibold text-[#1D1A17]">
              {event.price === 0 ? "Free Entry" : `${event.price} MAD`}
            </p>
          </div>

          <Link
            href={`/events/${event.id}`}
            className="flex items-center gap-1.5 rounded-full bg-[#1D1A17] px-4 py-2 text-xs font-medium text-white shadow-xs transition-all hover:bg-[#C9956B] active:scale-95"
          >
            <Ticket size={13} />
            <span>Book Ticket</span>
          </Link>
        </div>
      </div>
    </div>
  );
}