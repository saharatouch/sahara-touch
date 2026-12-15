"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Building2,
  CalendarCheck,
  Users,
  Coins,
  Home,
  Menu,
  X,
  Sparkles,
  ChevronRight,
} from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab");
  const [isOpen, setIsOpen] = useState(false);

  // إغلاق القائمة تلقائيًا عند تغيير المسار أو التبويب في الهواتف
  useEffect(() => {
    setIsOpen(false);
  }, [pathname, currentTab]);

  const navGroups = [
    {
      title: "Core Center",
      items: [
        { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { name: "Commissions", href: "/admin?tab=commissions", icon: Coins },
      ],
    },
    {
      title: "Services & Property",
      items: [
        { name: "Listings & Services", href: "/admin/listings", icon: Building2 },
      ],
    },
    {
      title: "Operations & Users",
      items: [
        { name: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
        { name: "Users & Partners", href: "/admin/users", icon: Users },
      ],
    },
  ];

  function checkIsActive(href: string) {
    if (href === "/admin?tab=commissions") {
      return pathname === "/admin" && currentTab === "commissions";
    }
    if (href === "/admin") {
      return pathname === "/admin" && currentTab !== "commissions";
    }
    return pathname.startsWith(href);
  }

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-gradient-to-b from-[#0B2532] via-[#0F3040] to-[#081B24] text-white select-none">
      <div>
        {/* LUXURY BRANDING & CIRCULAR LOGO HEADER */}
        <div className="relative border-b border-[#C9956B]/20 p-6 bg-[#081B24]/80 backdrop-blur-xl">
          <Link href="/admin" className="group flex flex-col items-center gap-3 text-center">
            {/* CIRCULAR MODERN LUXURY LOGO CONTAINER */}
            <div className="relative flex items-center justify-center">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#C9956B] via-[#D8B67A] to-[#C9956B] opacity-40 blur-md transition-all duration-500 group-hover:opacity-100 group-hover:blur-lg" />

              <div className="relative h-20 w-20 rounded-full bg-gradient-to-b from-[#1D1A17] to-[#0A0908] p-1 shadow-2xl ring-2 ring-[#C9956B]/40 transition-transform duration-500 group-hover:scale-105">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#12100E] border border-white/5 p-2">
                  <img
                    src="/images/logo.png"
                    alt="Sahara Touch"
                    className="h-10 w-auto object-contain filter drop-shadow-[0_2px_8px_rgba(201,149,107,0.3)] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              </div>
            </div>

            {/* BRAND TITLE & TAG */}
            <div className="flex flex-col items-center mt-1">
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl font-bold tracking-wider text-white">
                  Sahara
                  <span className="bg-gradient-to-r from-[#C9956B] to-[#D8B67A] bg-clip-text text-transparent">
                    Touch
                  </span>
                </span>
                <span className="inline-flex items-center rounded-full border border-[#C9956B]/40 bg-[#C9956B]/10 px-2 py-0.5 text-[9px] font-bold tracking-widest text-[#D8B67A] shadow-sm">
                  PRO
                </span>
              </div>
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-gray-400/90 mt-1">
                Luxury Travel Admin
              </span>
            </div>
          </Link>

          {/* MAIN WEBSITE ACTION BUTTON */}
          <Link
            href="/"
            className="group relative mt-6 flex items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#C9956B] via-[#B8845A] to-[#C9956B] bg-[length:200%_auto] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-[#C9956B]/20 transition-all duration-300 hover:bg-right hover:shadow-xl hover:shadow-[#C9956B]/30 active:scale-[0.98]"
          >
            <Home
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            <span>Main Website</span>
            <ChevronRight
              size={14}
              className="opacity-60 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* DYNAMIC NAVIGATION LINKS WITH MOTION */}
        <nav className="space-y-6 p-4">
          {navGroups.map((group, groupIdx) => (
            <div key={groupIdx}>
              <p className="px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#C9956B]/70 mb-2.5">
                {group.title}
              </p>
              <div className="space-y-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = checkIsActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="relative block"
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#C9956B]/20 to-[#C9956B]/5 border border-[#C9956B]/30 shadow-md shadow-black/20"
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}

                      <div
                        className={`group relative flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? "text-white font-semibold"
                            : "text-gray-300 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <div className="flex items-center gap-3.5 z-10">
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-300 ${
                              isActive
                                ? "bg-gradient-to-br from-[#C9956B] to-[#B8845A] text-white shadow-md shadow-[#C9956B]/30"
                                : "bg-white/5 text-gray-400 group-hover:bg-[#C9956B]/10 group-hover:text-[#C9956B]"
                            }`}
                          >
                            <Icon size={17} />
                          </div>
                          <span>{item.name}</span>
                        </div>

                        {isActive && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="h-1.5 w-1.5 rounded-full bg-[#D8B67A] shadow-[0_0_8px_#D8B67A] z-10"
                          />
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* LUXURY FOOTER */}
      <div className="p-4 border-t border-white/10 bg-[#081B24]/90 backdrop-blur-md text-center">
        <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 font-medium tracking-wide">
          <Sparkles size={13} className="text-[#D8B67A] animate-pulse" />
          <span>Sahara Touch Experience v2.0</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. MOBILE NAVBAR TOP BAR */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-[#C9956B]/20 bg-[#0B2532] px-4 text-white shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20 active:scale-95 transition-all"
            aria-label="Toggle Navigation"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <span className="font-serif text-lg font-bold text-white">
            Sahara<span className="text-[#C9956B]">Touch</span>
          </span>
        </div>

        <Link
          href="/"
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#C9956B] to-[#B8845A] px-3 py-1.5 text-xs font-bold text-white shadow-md active:scale-95 transition-all"
        >
          <Home size={14} />
          <span>Site</span>
        </Link>
      </div>

      {/* 2. MOBILE DRAWER & OVERLAY WITH FRAMER MOTION */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-md"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-80 shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 3. DESKTOP PERMANENT SIDEBAR */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-72 border-r border-[#C9956B]/20 shadow-2xl">
        <SidebarContent />
      </aside>
    </>
  );
}