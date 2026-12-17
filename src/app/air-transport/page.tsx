"use client";

import Link from "next/link";
import { ArrowLeft, Plane, Sparkles } from "lucide-react";

export default function AirTransportPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAF8F5] px-4 py-14 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#D8B67A1E,transparent_62%)]" />

      <div className="relative w-full max-w-xl rounded-3xl border border-[#ECE7DE] bg-white p-7 text-center shadow-[0_14px_40px_rgba(29,26,23,0.05)] sm:p-11">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B67A]/45 bg-[#FAF8F5] px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#C9956B] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#D8B67A]" />
          <span>Soon</span>
        </div>

        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#1D1A17] sm:text-5xl">
          SDrive
        </h1>

        <div className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE8] px-3.5 py-1 text-xs font-medium text-[#716A63]">
          <Plane className="h-3.5 w-3.5 text-[#C9956B]" />
          <span>Air Transfer Service</span>
        </div>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#716A63] sm:text-[15px]">
          SDrive air transfer service is coming soon within Sahara Touch—designed for seamless airport arrivals, private flights, and tailored aerial connections.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#1D1A17] px-5 py-2.5 text-xs font-medium text-white shadow-xs transition-all duration-200 hover:bg-[#C9956B] active:scale-95 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}