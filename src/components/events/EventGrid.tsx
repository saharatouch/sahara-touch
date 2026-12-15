"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Ticket } from "lucide-react";

export type EventItem = {
  id: string | number;
  title: string;
  category?: string;
  image: string;
  date: string;
  location: string;
  price: number;
};

export default function EventGrid({ events }: { events: EventItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {events.map((event) => (
        <div
          key={event.id}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#ECE7DE] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C9956B]/40 hover:shadow-xl"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2EFEA]">
            <Image
              src={event.image}
              alt={event.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute top-3 left-3 rounded-xl border border-white/20 bg-black/60 px-3 py-1.5 text-center text-white backdrop-blur-md">
              <Calendar size={13} className="mx-auto mb-0.5 text-[#F3C78F]" />
              <span className="block text-[10px] font-semibold uppercase tracking-wider">
                {event.date}
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9956B]">
                {event.category || "Event"}
              </span>
              <h3 className="mt-1 line-clamp-1 font-serif text-base font-medium text-[#1D1A17] transition-colors group-hover:text-[#C9956B]">
                {event.title}
              </h3>
              <div className="mt-3 flex items-center gap-1 text-xs text-[#716A63]">
                <MapPin size={13} className="text-[#C9956B]" />
                <span className="line-clamp-1">{event.location}</span>
              </div>
            </div>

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
                <span>Tickets</span>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}