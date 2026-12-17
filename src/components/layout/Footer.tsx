"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, Sparkles } from "lucide-react";
import STLogo from "@/components/shared/STLogo";

const company = [
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Contact",
    href: "/contact",
  },
  {
    title: "Partners",
    href: "/partner",
  },
  {
    title: "Careers",
    href: "/careers",
  },
];

const services = [
  {
    title: "Luxury Stays",
    href: "/apartments",
  },
  {
    title: "Cars",
    href: "/cars",
  },
  {
    title: "Experiences",
    href: "/experiences",
  },
  {
    title: "Transfers",
    href: "/transport",
  },
];

const legal = [
  {
    title: "Privacy Policy",
    href: "/privacy",
  },
  {
    title: "Terms of Service",
    href: "/terms",
  },
];

export default function Footer() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#111111] text-white">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#C9956B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1">
            <STLogo />

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/70 sm:text-sm">
              Sahara Touch is the premium platform for
              discovering luxury stays, premium cars,
              unforgettable experiences and exclusive
              travel services across Southern Morocco.
            </p>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9956B]/25 bg-[#C9956B]/10 px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#D8B67A]">
              <Sparkles className="h-3 w-3" />
              <span>Southern Morocco • Laayoune</span>
            </div>
          </div>

          {/* Company */}
          <div
            onMouseEnter={() => setActiveGroup("company")}
            onMouseLeave={() => setActiveGroup(null)}
            className="rounded-2xl border border-transparent p-1 transition-colors duration-200 hover:border-white/5"
          >
            <h3
              className={`mb-3 text-sm font-bold tracking-tight transition-colors sm:text-base ${
                activeGroup === "company" ? "text-[#D8B67A]" : "text-white"
              }`}
            >
              Company
            </h3>

            <div className="flex flex-col gap-2 sm:gap-2.5">
              {company.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="text-xs text-white/70 transition-all duration-200 hover:translate-x-0.5 hover:text-[#D8B67A] sm:text-sm"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div
            onMouseEnter={() => setActiveGroup("services")}
            onMouseLeave={() => setActiveGroup(null)}
            className="rounded-2xl border border-transparent p-1 transition-colors duration-200 hover:border-white/5"
          >
            <h3
              className={`mb-3 text-sm font-bold tracking-tight transition-colors sm:text-base ${
                activeGroup === "services" ? "text-[#D8B67A]" : "text-white"
              }`}
            >
              Services
            </h3>

            <div className="flex flex-col gap-2 sm:gap-2.5">
              {services.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="text-xs text-white/70 transition-all duration-200 hover:translate-x-0.5 hover:text-[#D8B67A] sm:text-sm"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div
            onMouseEnter={() => setActiveGroup("legal")}
            onMouseLeave={() => setActiveGroup(null)}
            className="rounded-2xl border border-transparent p-1 transition-colors duration-200 hover:border-white/5"
          >
            <h3
              className={`mb-3 text-sm font-bold tracking-tight transition-colors sm:text-base ${
                activeGroup === "legal" ? "text-[#D8B67A]" : "text-white"
              }`}
            >
              Legal
            </h3>

            <div className="flex flex-col gap-2 sm:gap-2.5">
              {legal.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="text-xs text-white/70 transition-all duration-200 hover:translate-x-0.5 hover:text-[#D8B67A] sm:text-sm"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-center text-[11px] text-white/60 sm:flex-row sm:text-xs">
          <p>© 2026 Sahara Touch. All rights reserved.</p>

          <div className="flex items-center gap-3">
            <p className="font-medium text-white/80">
              Created by <span className="text-[#D8B67A]">STOUCH Morocco</span>
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:border-[#C9956B] hover:bg-[#C9956B] hover:text-white active:scale-95"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}