"use client";

import { ShieldCheck, MessageSquare, PhoneCall, Building2 } from "lucide-react";

export default function EventHost() {
  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-xl font-bold text-[#0F3040] mb-6">Organisateur</h3>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F3040] text-white font-bold text-xl">
            <Building2 className="text-[#C9956B]" size={28} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-lg font-bold text-[#0F3040]">Comité d&apos;Organisation Culturelle</h4>
              <ShieldCheck size={18} className="text-[#C9956B]" />
            </div>
            <p className="text-xs text-gray-500 font-medium">Association du Patrimoine de Laâyoune</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/212600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0F3040] transition hover:bg-[#F2EDE4]"
          >
            <MessageSquare size={16} className="text-[#C9956B]" />
            <span>Contact</span>
          </a>
          <a
            href="tel:+212600000000"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#0F3040] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#0F3040]/90"
          >
            <PhoneCall size={16} className="text-[#C9956B]" />
            <span>Info Line</span>
          </a>
        </div>
      </div>
    </div>
  );
}