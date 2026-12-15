"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Heart,
  User,
  LogOut,
  Compass,
  MapPin,
  Sparkles,
  CheckCircle2,
  Clock,
  Menu,
  X,
} from "lucide-react";

interface UserType {
  id?: string;
  full_name?: string | null;
  email?: string | null;
  role?: string;
}

export default function CustomerDashboardClient({ user }: { user: UserType }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"trips" | "saved" | "profile">("trips");

  const fullName = user?.full_name || "Traveler";
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const myTrips = [
    {
      id: "ST-2041",
      title: "Foum El Oued Coastal Residence",
      location: "Laayoune, Southern Morocco",
      dates: "10 Dec – 14 Dec 2026",
      status: "Confirmed",
      total: "2,400 MAD",
    },
    {
      id: "ST-2089",
      title: "Sahara Dunes Sunset Excursion",
      location: "Laayoune Region",
      dates: "12 Dec 2026",
      status: "Upcoming",
      total: "650 MAD",
    },
  ];

  const savedItems = [
    {
      title: "Ocean View Suite — Laayoune",
      category: "Apartment",
      price: "550 MAD / night",
      href: "/stays",
    },
    {
      title: "Dacia Duster 4x4 Comfort",
      category: "Car Rental",
      price: "420 MAD / day",
      href: "/cars",
    },
  ];

  return (
    <div className="min-h-screen bg-[#111316] text-zinc-100 font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#15181C]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-sm font-bold tracking-[0.2em] uppercase text-white"
            >
              Sahara<span className="text-amber-400">Touch</span>
            </Link>
            <span className="hidden sm:inline-block text-[11px] px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
              Client Space
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs text-zinc-300">
            <Link href="/stays" className="hover:text-white transition">
              Stays
            </Link>
            <Link href="/cars" className="hover:text-white transition">
              Cars
            </Link>
            <Link href="/experiences" className="hover:text-white transition">
              Experiences
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-rose-400 transition"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-200"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#15181C] px-4 py-3 space-y-2 text-xs">
            <Link href="/stays" className="block py-1.5 text-zinc-300">
              Stays
            </Link>
            <Link href="/cars" className="block py-1.5 text-zinc-300">
              Cars
            </Link>
            <Link href="/experiences" className="block py-1.5 text-zinc-300">
              Experiences
            </Link>
            <Link href="/" className="block py-1.5 text-rose-400">
              Sign Out
            </Link>
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Welcome Banner */}
        <section className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#1B1F24] via-[#171A1F] to-[#1D1B17] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-amber-400 text-zinc-950 font-bold text-lg flex items-center justify-center shrink-0">
              {initials || "C"}
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                Welcome back
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mt-0.5">
                {fullName}
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                {user?.email || "Client Member"} • Ready for your next Southern Morocco trip
              </p>
            </div>
          </div>

          <Link
            href="/experiences"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-zinc-950 text-xs font-semibold hover:bg-amber-300 transition shrink-0"
          >
            <Compass size={15} />
            <span>Explore Destinations</span>
          </Link>
        </section>

        {/* Quick Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-white/10 bg-[#171A1F] p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs">
              <span>My Trips</span>
              <Calendar size={16} className="text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-2">{myTrips.length}</p>
            <p className="text-[11px] text-zinc-500 mt-1">Active & upcoming reservations</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#171A1F] p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs">
              <span>Saved Favorites</span>
              <Heart size={16} className="text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-2">{savedItems.length}</p>
            <p className="text-[11px] text-zinc-500 mt-1">Stays, cars & tours bookmarked</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#171A1F] p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs">
              <span>Traveler Status</span>
              <Sparkles size={16} className="text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-2">Client</p>
            <p className="text-[11px] text-emerald-400 mt-1">Verified account</p>
          </div>
        </section>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <button
            onClick={() => setActiveTab("trips")}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition ${
              activeTab === "trips"
                ? "bg-amber-400 text-zinc-950 font-semibold"
                : "bg-white/5 text-zinc-400 hover:text-white"
            }`}
          >
            My Trips
          </button>
          <button
            onClick={() => setActiveTab("saved")}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition ${
              activeTab === "saved"
                ? "bg-amber-400 text-zinc-950 font-semibold"
                : "bg-white/5 text-zinc-400 hover:text-white"
            }`}
          >
            Saved Items
          </button>
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition ${
              activeTab === "profile"
                ? "bg-amber-400 text-zinc-950 font-semibold"
                : "bg-white/5 text-zinc-400 hover:text-white"
            }`}
          >
            Profile
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "trips" && (
          <section className="space-y-4">
            {myTrips.map((trip) => (
              <div
                key={trip.id}
                className="rounded-2xl border border-white/10 bg-[#171A1F] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono text-amber-400">{trip.id}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} /> {trip.location}
                    </span>
                  </div>
                  <h2 className="text-base font-semibold text-white">{trip.title}</h2>
                  <p className="text-xs text-zinc-400 inline-flex items-center gap-1.5">
                    <Clock size={13} /> {trip.dates}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-3 sm:pt-0 border-t sm:border-0 border-white/10">
                  <span className="text-sm font-bold text-white">{trip.total}</span>
                  <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 size={12} /> {trip.status}
                  </span>
                </div>
              </div>
            ))}
          </section>
        )}

        {activeTab === "saved" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#171A1F] p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
                    {item.category}
                  </span>
                  <h3 className="text-base font-semibold text-white mt-1">{item.title}</h3>
                  <p className="text-xs text-zinc-400 mt-1">{item.price}</p>
                </div>
                <Link
                  href={item.href}
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white transition"
                >
                  View
                </Link>
              </div>
            ))}
          </section>
        )}

        {activeTab === "profile" && (
          <section className="rounded-2xl border border-white/10 bg-[#171A1F] p-6 max-w-xl space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <User size={16} className="text-amber-400" />
              <span>Client Details</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-zinc-500">Full Name</p>
                <p className="text-white font-medium mt-1">{fullName}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-zinc-500">Email</p>
                <p className="text-white font-medium mt-1">{user?.email || "—"}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-zinc-500">Role</p>
                <p className="text-amber-400 font-medium mt-1 capitalize">
                  {user?.role || "customer"}
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}