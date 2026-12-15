"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  Compass,
  CalendarCheck,
  BarChart3,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Plus,
  Home,
  ChevronRight,
  Sparkles,
  Loader2,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/partner/dashboard", icon: LayoutDashboard },
  { name: "My Listings", href: "/partner/listings", icon: Compass },
  { name: "Bookings", href: "/partner/bookings", icon: CalendarCheck },
  { name: "Analytics", href: "/partner/analytics", icon: BarChart3 },
  { name: "Profile", href: "/partner/profile", icon: User },
  { name: "Settings", href: "/partner/settings", icon: Settings },
];

export default function PartnerSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  // Auto-close sidebar when switching routes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);

    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setIsOpen(false);
      router.replace("/login");
      router.refresh();
    } catch {
      window.location.href = "/api/auth/signout";
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <>
      {/* Ultra-Modern Mobile Floating Toggle - Top Right */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2.5 rounded-2xl bg-[#C9956B] text-white shadow-xl shadow-[#C9956B]/25 border border-white/20 hover:bg-[#B8865E] active:scale-90 transition-all duration-300 flex items-center justify-center backdrop-blur-md"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Backdrop Glass Overlay for Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[#16191D]/60 backdrop-blur-md z-40 md:hidden transition-all duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Luxury Creative Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-72 md:w-68 bg-[#FAF8F5] border-r border-[#ECE7DE] flex flex-col justify-between p-5 transition-transform duration-300 ease-out shrink-0 shadow-2xl md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Subtle Luxury Ambient Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-[#C9956B]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-5">
          {/* Top Brand & Header Section */}
          <div className="flex flex-col items-center text-center space-y-3 pt-1">
            {/* 1. Sahara Touch Partner Creative Pill */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#ECE7DE] shadow-xs">
              <Sparkles size={11} className="text-[#C9956B] animate-pulse" />
              <span className="text-[10px] tracking-widest uppercase text-[#16191D] font-bold">
                Sahara Touch <span className="text-[#C9956B]">Partner</span>
              </span>
            </div>

            {/* 2. Logo in Obsidian Circle with Warm Gold Ring */}
            <Link href="/partner/dashboard" className="block group relative">
              <div className="relative w-22 h-22 rounded-full bg-[#16191D] p-0.5 shadow-xl shadow-black/10 group-hover:scale-105 transition-all duration-300 ring-4 ring-[#C9956B]/20 group-hover:ring-[#C9956B]/50">
                <div className="w-full h-full rounded-full bg-radial from-[#242930] to-[#16191D] flex items-center justify-center p-3 border border-white/10 overflow-hidden">
                  <Image
                    src="/images/LOGO.png"
                    alt="Sahara Touch Logo"
                    width={60}
                    height={60}
                    className="object-contain max-h-full max-w-full drop-shadow"
                    priority
                  />
                </div>
              </div>
            </Link>

            {/* 3. Sleek Home Button directly under Logo */}
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="w-full group flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#16191D] bg-white border border-[#ECE7DE] hover:border-[#C9956B]/40 hover:bg-[#16191D] hover:text-white transition-all duration-300 shadow-2xs"
            >
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-lg bg-[#FAF8F5] group-hover:bg-[#C9956B]/20 text-[#C9956B] transition-colors">
                  <Home size={14} />
                </div>
                <span>Back to Home</span>
              </div>
              <ChevronRight
                size={13}
                className="text-gray-400 group-hover:text-[#C9956B] group-hover:translate-x-0.5 transition-all"
              />
            </Link>
          </div>

          {/* Quick Action CTA Button */}
          <div className="pt-1">
            <Link
              href="/partner/listings/new"
              onClick={() => setIsOpen(false)}
              className="w-full relative group overflow-hidden flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#C9956B] to-[#B8865E] text-white font-bold text-xs tracking-wider uppercase shadow-lg shadow-[#C9956B]/20 hover:shadow-xl hover:shadow-[#C9956B]/30 active:scale-[0.98] transition-all duration-300"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              <div className="p-1 rounded-lg bg-white/20">
                <Plus size={14} strokeWidth={3} />
              </div>
              <span>New Listing</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 pt-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/partner/dashboard"
                  ? pathname === "/partner/dashboard" || pathname === "/partner"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`relative group flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                    isActive
                      ? "bg-[#16191D] text-white shadow-lg shadow-black/10"
                      : "text-gray-600 hover:bg-white hover:text-[#16191D] hover:shadow-2xs"
                  }`}
                >
                  {/* Left Active Glow Pill */}
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#C9956B] rounded-r-full" />
                  )}

                  <div className="flex items-center gap-3">
                    <Icon
                      size={17}
                      className={`transition-colors duration-300 ${
                        isActive
                          ? "text-[#C9956B]"
                          : "text-gray-400 group-hover:text-[#C9956B]"
                      }`}
                    />
                    <span>{item.name}</span>
                  </div>

                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C9956B] shadow-xs shadow-[#C9956B]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / Sign Out Section */}
        <div className="relative z-10 pt-4 border-t border-[#ECE7DE]">
          <button
            type="button"
            disabled={signingOut}
            onClick={handleSignOut}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold uppercase tracking-wider text-gray-500 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-60 transition-all duration-200 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              {signingOut ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <LogOut size={17} />
              )}
              <span>{signingOut ? "Signing Out..." : "Sign Out"}</span>
            </div>
            <ChevronRight size={13} className="opacity-40" />
          </button>
        </div>
      </aside>
    </>
  );
}