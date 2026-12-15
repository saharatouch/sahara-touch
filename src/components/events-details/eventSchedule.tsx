"use client";

import { Clock, CalendarDays } from "lucide-react";

type ScheduleItem = {
  time: string;
  event: string;
};

type EventScheduleProps = {
  schedule?: ScheduleItem[];
};

export default function EventSchedule({
  schedule = [
    { time: "Matin (09:00 - 12:30)", event: "Ouverture des tentes traditionnelles & Foire de l'artisanat" },
    { time: "Après-midi (15:30 - 18:30)", event: "Démonstration de Fantasia, contes et poésie Hassanie" },
    { time: "Soir (20:00 - 23:00)", event: "Concerts de musique sahraouie et rencontres interculturelles" },
  ],
}: EventScheduleProps) {
  if (!schedule || schedule.length === 0) return null;

  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-xl font-bold text-[#0F3040] mb-6 flex items-center gap-2">
        <CalendarDays className="text-[#C9956B]" size={22} />
        <span>Programme Général</span>
      </h3>

      <div className="flex flex-col gap-4">
        {schedule.map((item, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-[#ECE7DE]/70 bg-[#F2EDE4]/30 p-4">
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C9956B]">
              <Clock size={16} />
              {item.time}
            </span>
            <span className="text-sm font-semibold text-[#0F3040]">{item.event}</span>
          </div>
        ))}
      </div>
    </div>
  );
}