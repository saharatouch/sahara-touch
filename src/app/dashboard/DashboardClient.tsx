"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Edit3,
  Hotel,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Tent,
  User,
  UserCheck,
  X,
  XCircle,
} from "lucide-react";

interface UserType {
  id?: string;
  full_name?: string | null;
  email?: string | null;
  phone?: string | null;
  avatar_url?: string | null;
  city?: string | null;
  business_name?: string | null;
  bio?: string | null;
  role?: string;
}

export interface ClientBookingItem {
  id: string;
  booking_number?: string;
  title: string;
  type: "apartment" | "hotel" | "car" | "camp" | "experience" | "event";
  city?: string;
  dates: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  status_note?: string;
  total_price: string;
  image?: string;
}

interface DashboardClientProps {
  user: UserType;
  bookings?: ClientBookingItem[];
  onCancelBooking?: (
    bookingId: string,
    reason?: string
  ) => Promise<{ success: boolean; error?: string } | void> | void;
  onUpdateBooking?: (
    bookingId: string,
    payload: { dates: string; status_note?: string }
  ) => Promise<{ success: boolean; error?: string } | void> | void;
}

const TYPE_TABS: {
  key: "all" | ClientBookingItem["type"];
  label: string;
}[] = [
  { key: "all", label: "All" },
  { key: "apartment", label: "Apartments" },
  { key: "hotel", label: "Hotels" },
  { key: "car", label: "Cars" },
  { key: "camp", label: "Camps" },
  { key: "experience", label: "Experiences" },
  { key: "event", label: "Events" },
];

const CANCEL_REASONS = [
  "Change of travel plans",
  "Found a better option",
  "Dates no longer suitable",
  "Booked by mistake",
];

function getTypeIcon(type: ClientBookingItem["type"]) {
  switch (type) {
    case "apartment":
      return Building2;
    case "hotel":
      return Hotel;
    case "car":
      return Car;
    case "camp":
      return Tent;
    case "event":
      return Calendar;
    default:
      return Compass;
  }
}

function getStatusMeta(status: ClientBookingItem["status"]) {
  switch (status) {
    case "confirmed":
      return {
        label: "Confirmed",
        badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
        dot: "bg-emerald-500",
        step: "Confirmed & scheduled",
        icon: CheckCircle2,
      };
    case "completed":
      return {
        label: "Completed",
        badge: "bg-sky-50 text-sky-700 border-sky-200",
        dot: "bg-sky-500",
        step: "Trip completed",
        icon: CheckCircle2,
      };
    case "cancelled":
      return {
        label: "Cancelled",
        badge: "bg-rose-50 text-rose-700 border-rose-200",
        dot: "bg-rose-500",
        step: "Booking cancelled",
        icon: XCircle,
      };
    default:
      return {
        label: "Pending",
        badge: "bg-amber-50 text-amber-700 border-amber-200",
        dot: "bg-amber-500",
        step: "Pending partner confirmation",
        icon: Clock,
      };
  }
}

export default function DashboardClient({
  user,
  bookings,
  onCancelBooking,
  onUpdateBooking,
}: DashboardClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedType, setSelectedType] =
    useState<"all" | ClientBookingItem["type"]>("all");
  const [statusFilter, setStatusFilter] =
    useState<"all" | ClientBookingItem["status"]>("all");

  const [items, setItems] = useState<ClientBookingItem[]>(bookings ?? []);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Edit Modal State
  const [editingBooking, setEditingBooking] =
    useState<ClientBookingItem | null>(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [customDatesText, setCustomDatesText] = useState("");
  const [editNote, setEditNote] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  // Cancel Modal State
  const [cancellingBooking, setCancellingBooking] =
    useState<ClientBookingItem | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const userName = user?.full_name || "Guest";

  const stats = useMemo(() => {
    const active = items.filter(
      (b) => b.status === "pending" || b.status === "confirmed"
    ).length;
    const confirmed = items.filter((b) => b.status === "confirmed").length;
    const completed = items.filter((b) => b.status === "completed").length;
    return {
      total: items.length,
      active,
      confirmed,
      completed,
    };
  }, [items]);

  const visibleBookings = useMemo(() => {
    return items.filter((item) => {
      const matchType = selectedType === "all" || item.type === selectedType;
      const matchStatus =
        statusFilter === "all" || item.status === statusFilter;
      return matchType && matchStatus;
    });
  }, [items, selectedType, statusFilter]);

  function openEditModal(booking: ClientBookingItem) {
    setFeedback(null);
    setEditingBooking(booking);

    const matchedDates = booking.dates.match(/\d{4}-\d{2}-\d{2}/g);
    if (matchedDates && matchedDates.length >= 2) {
      setStartDate(matchedDates[0]);
      setEndDate(matchedDates[1]);
      setCustomDatesText("");
    } else if (matchedDates && matchedDates.length === 1) {
      setStartDate(matchedDates[0]);
      setEndDate("");
      setCustomDatesText("");
    } else {
      setStartDate("");
      setEndDate("");
      setCustomDatesText(booking.dates);
    }

    setEditNote(booking.status_note ?? "");
  }

  function buildUpdatedDatesString(): string {
    if (startDate && endDate) {
      return `${startDate} → ${endDate}`;
    }
    if (startDate) {
      return startDate;
    }
    return customDatesText.trim();
  }

  async function handleSaveEdit() {
    if (!editingBooking) return;
    const finalDates = buildUpdatedDatesString();
    if (!finalDates) return;

    setSavingEdit(true);
    setFeedback(null);

    try {
      if (onUpdateBooking) {
        const res = await onUpdateBooking(editingBooking.id, {
          dates: finalDates,
          status_note: editNote.trim() || undefined,
        });
        if (res && !res.success) {
          setFeedback({
            type: "error",
            message: res.error || "Could not update booking.",
          });
          return;
        }
      }

      setItems((prev) =>
        prev.map((b) =>
          b.id === editingBooking.id
            ? {
                ...b,
                dates: finalDates,
                status_note: editNote.trim() || b.status_note,
              }
            : b
        )
      );
      setFeedback({
        type: "success",
        message: "Reservation dates and note updated.",
      });
      setEditingBooking(null);
    } catch {
      setFeedback({
        type: "error",
        message: "An error occurred while updating the reservation.",
      });
    } finally {
      setSavingEdit(false);
    }
  }

  function openCancelModal(booking: ClientBookingItem) {
    if (booking.status === "cancelled" || booking.status === "completed") {
      return;
    }
    setFeedback(null);
    setCancellingBooking(booking);
    setCancelReason("");
  }

  async function handleConfirmCancel() {
    if (!cancellingBooking) return;
    const target = cancellingBooking;
    setConfirmingCancel(true);
    setBusyId(target.id);
    setFeedback(null);

    try {
      if (onCancelBooking) {
        const res = await onCancelBooking(
          target.id,
          cancelReason.trim() || undefined
        );
        if (res && !res.success) {
          setFeedback({
            type: "error",
            message: res.error || "Could not cancel booking.",
          });
          return;
        }
      }

      setItems((prev) =>
        prev.map((b) =>
          b.id === target.id
            ? {
                ...b,
                status: "cancelled",
                status_note: cancelReason.trim()
                  ? `Cancelled: ${cancelReason.trim()}`
                  : "Cancelled by guest",
              }
            : b
        )
      );
      setFeedback({
        type: "success",
        message: `Reservation "${target.title}" has been cancelled.`,
      });
      setCancellingBooking(null);
    } catch {
      setFeedback({
        type: "error",
        message: "An error occurred while cancelling the reservation.",
      });
    } finally {
      setConfirmingCancel(false);
      setBusyId(null);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#0F3040] flex flex-col lg:flex-row font-sans">
      {/* Mobile / Tablet Top Bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3.5 border-b border-[#ECE7DE] bg-white/95 backdrop-blur-md sticky top-0 z-40">
        <Link
          href="/"
          className="font-serif text-lg font-bold tracking-widest uppercase text-[#0F3040]"
        >
          SAHARA<span className="text-[#C9956B]">.</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/profile"
            className="p-2 rounded-xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#0F3040]"
            aria-label="My Profile"
          >
            <User size={16} className="text-[#C9956B]" />
          </Link>
          <Link
            href="/"
            className="px-3.5 py-1.5 rounded-xl bg-[#C9956B] text-white text-xs font-semibold shadow-2xs"
          >
            Book Now
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle Menu"
            className="p-2 rounded-xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#0F3040]"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[#0F3040]/45 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Modern Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-[#ECE7DE] flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="px-1 flex items-center justify-between">
            <div>
              <Link
                href="/"
                className="font-serif text-xl font-bold tracking-widest text-[#0F3040] uppercase"
              >
                SAHARA<span className="text-[#C9956B]">.</span>
              </Link>
              <p className="text-[11px] tracking-wider text-[#0F3040]/60 uppercase mt-0.5">
                Client Portal
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] border border-[#ECE7DE] px-2.5 py-1 text-[10px] font-bold text-[#C9956B]">
              <ShieldCheck size={12} />
              Member
            </span>
          </div>

          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-gradient-to-br from-[#FAF8F5] to-white border border-[#ECE7DE] hover:border-[#C9956B] transition shadow-2xs"
          >
            {user?.avatar_url ? (
              <img
                src={user.avatar_url}
                alt={userName}
                className="h-11 w-11 rounded-full object-cover border border-[#ECE7DE] shrink-0"
              />
            ) : (
              <div className="h-11 w-11 rounded-full bg-[#0F3040] flex items-center justify-center font-bold text-[#C9956B] text-sm shrink-0">
                {userName.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#0F3040] truncate">
                {userName}
              </p>
              <p className="text-[11px] text-[#C9956B] font-semibold truncate">
                View & edit profile →
              </p>
            </div>
          </Link>

          <div className="space-y-1">
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-[#0F3040]/45">
              Categories
            </p>
            {TYPE_TABS.map((tab) => {
              const active = selectedType === tab.key;
              const count =
                tab.key === "all"
                  ? items.length
                  : items.filter((b) => b.type === tab.key).length;

              return (
                <button
                  key={tab.key}
                  onClick={() => {
                    setSelectedType(tab.key);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                    active
                      ? "bg-[#0F3040] text-white font-semibold shadow-xs"
                      : "text-[#0F3040]/75 hover:text-[#0F3040] hover:bg-[#FAF8F5]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      active
                        ? "bg-[#C9956B] text-white"
                        : "bg-[#FAF8F5] text-[#0F3040]/70 border border-[#ECE7DE]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 border-t border-[#ECE7DE] space-y-1.5 bg-white">
          <Link
            href="/dashboard/profile"
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#0F3040] hover:bg-[#FAF8F5] transition"
          >
            <User size={15} className="text-[#C9956B]" />
            <span>My Profile</span>
          </Link>
          <Link
            href="/"
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#0F3040] hover:bg-[#FAF8F5] transition"
          >
            <Compass size={15} className="text-[#C9956B]" />
            <span>Explore Listings</span>
          </Link>
          <Link
            href="/auth/logout"
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-[#0F3040]/60 hover:text-rose-600 hover:bg-rose-50 transition"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-9 max-w-6xl mx-auto w-full space-y-7">
        {/* Modern Hero Header */}
        <header className="rounded-3xl bg-white border border-[#ECE7DE] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-2xs">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#ECE7DE] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C9956B]">
              <UserCheck size={12} />
              My Dashboard
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040] tracking-tight mt-2">
              Welcome back, {userName}
            </h1>
            <p className="text-xs sm:text-sm text-[#0F3040]/65 mt-1">
              Manage your reservations, update dates, or cancel anytime with ease.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            <Link
              href="/dashboard/profile"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border border-[#ECE7DE] bg-[#FAF8F5] text-[#0F3040] text-xs font-bold hover:border-[#C9956B] transition"
            >
              <User size={14} className="text-[#C9956B]" />
              <span>Profile Page</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#C9956B] text-white text-xs font-bold hover:bg-[#b58258] transition shadow-sm"
            >
              <Sparkles size={14} />
              <span>Explore & Book</span>
            </Link>
          </div>
        </header>

        {/* Compact Account Info Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="rounded-2xl bg-white border border-[#ECE7DE] p-4 flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B]">
              <Mail size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#0F3040]/45">
                Email Address
              </p>
              <p className="text-xs font-semibold text-[#0F3040] truncate">
                {user?.email || "Not provided"}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#ECE7DE] p-4 flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B]">
              <Phone size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#0F3040]/45">
                Phone Number
              </p>
              <p className="text-xs font-semibold text-[#0F3040] truncate">
                {user?.phone || "Not provided"}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#ECE7DE] p-4 flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B]">
              <MapPin size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#0F3040]/45">
                Preferred City
              </p>
              <p className="text-xs font-semibold text-[#0F3040] truncate">
                {user?.city || "Laâyoune, Morocco"}
              </p>
            </div>
          </div>
        </section>

        {feedback && (
          <div
            className={`rounded-2xl border px-4 py-3.5 text-xs font-semibold flex items-center justify-between gap-3 ${
              feedback.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-rose-50 border-rose-200 text-rose-800"
            }`}
          >
            <span>{feedback.message}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="opacity-70 hover:opacity-100"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* Status Summary Cards */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <button
            onClick={() => setStatusFilter("all")}
            className={`text-left p-4 sm:p-5 rounded-2xl border transition ${
              statusFilter === "all"
                ? "bg-white border-[#C9956B] ring-2 ring-[#C9956B]/15 shadow-xs"
                : "bg-white border-[#ECE7DE] hover:border-[#C9956B]/50"
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F3040]/55">
              All Bookings
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040] mt-1">
              {stats.total}
            </p>
            <p className="text-[11px] text-[#0F3040]/45 mt-0.5">
              Total reservations
            </p>
          </button>

          <button
            onClick={() =>
              setStatusFilter(statusFilter === "pending" ? "all" : "pending")
            }
            className={`text-left p-4 sm:p-5 rounded-2xl border transition ${
              statusFilter === "pending"
                ? "bg-white border-amber-400 ring-2 ring-amber-400/15 shadow-xs"
                : "bg-white border-[#ECE7DE] hover:border-amber-300"
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F3040]/55">
              In Progress
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-amber-600 mt-1">
              {stats.active}
            </p>
            <p className="text-[11px] text-[#0F3040]/45 mt-0.5">
              Pending & upcoming
            </p>
          </button>

          <button
            onClick={() =>
              setStatusFilter(statusFilter === "confirmed" ? "all" : "confirmed")
            }
            className={`text-left p-4 sm:p-5 rounded-2xl border transition ${
              statusFilter === "confirmed"
                ? "bg-white border-emerald-500 ring-2 ring-emerald-500/15 shadow-xs"
                : "bg-white border-[#ECE7DE] hover:border-emerald-300"
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F3040]/55">
              Confirmed
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-emerald-600 mt-1">
              {stats.confirmed}
            </p>
            <p className="text-[11px] text-[#0F3040]/45 mt-0.5">
              Ready for trip
            </p>
          </button>

          <button
            onClick={() =>
              setStatusFilter(statusFilter === "completed" ? "all" : "completed")
            }
            className={`text-left p-4 sm:p-5 rounded-2xl border transition ${
              statusFilter === "completed"
                ? "bg-white border-sky-500 ring-2 ring-sky-500/15 shadow-xs"
                : "bg-white border-[#ECE7DE] hover:border-sky-300"
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F3040]/55">
              Completed
            </span>
            <p className="font-serif text-2xl sm:text-3xl font-bold text-sky-600 mt-1">
              {stats.completed}
            </p>
            <p className="text-[11px] text-[#0F3040]/45 mt-0.5">
              Past trips
            </p>
          </button>
        </section>

        {/* Horizontal Type Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {TYPE_TABS.map((tab) => {
            const active = selectedType === tab.key;
            const count =
              tab.key === "all"
                ? items.length
                : items.filter((b) => b.type === tab.key).length;

            return (
              <button
                key={tab.key}
                onClick={() => setSelectedType(tab.key)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border transition ${
                  active
                    ? "bg-[#0F3040] text-white border-[#0F3040] font-semibold shadow-2xs"
                    : "bg-white text-[#0F3040]/75 border-[#ECE7DE] hover:border-[#C9956B] hover:text-[#0F3040]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    active
                      ? "bg-[#C9956B] text-white"
                      : "bg-[#FAF8F5] text-[#0F3040]/65"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bookings List */}
        <section className="space-y-4">
          {visibleBookings.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#ECE7DE] p-12 text-center space-y-3 shadow-2xs">
              <p className="text-sm font-bold text-[#0F3040]">
                {items.length === 0
                  ? "You don't have any bookings yet"
                  : "No bookings found for this filter"}
              </p>
              <p className="text-xs text-[#0F3040]/60 max-w-md mx-auto">
                {items.length === 0
                  ? "Explore stays, cars, camps, and experiences across Laâyoune and Southern Morocco."
                  : "Change the booking type or status filter to see your reservations."}
              </p>
              {items.length === 0 && (
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C9956B] text-white text-xs font-bold hover:bg-[#b58258] transition"
                >
                  <Compass size={14} />
                  <span>Browse Listings</span>
                </Link>
              )}
            </div>
          ) : (
            visibleBookings.map((booking) => {
              const TypeIcon = getTypeIcon(booking.type);
              const statusMeta = getStatusMeta(booking.status);
              const StatusIcon = statusMeta.icon;
              const canModify =
                booking.status === "pending" || booking.status === "confirmed";

              return (
                <article
                  key={booking.id}
                  className="group rounded-3xl bg-white border border-[#ECE7DE] hover:border-[#C9956B] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition shadow-2xs"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    {booking.image ? (
                      <img
                        src={booking.image}
                        alt={booking.title}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-[#ECE7DE] shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] flex items-center justify-center text-[#C9956B] shrink-0">
                        <TypeIcon size={22} />
                      </div>
                    )}

                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] border border-[#ECE7DE] px-2.5 py-0.5 uppercase font-bold tracking-wider text-[#C9956B]">
                          <TypeIcon size={11} />
                          {booking.type}
                        </span>
                        {booking.booking_number && (
                          <span className="font-mono text-[#0F3040]/55">
                            #{booking.booking_number}
                          </span>
                        )}
                        {booking.city && (
                          <span className="inline-flex items-center gap-1 text-[#0F3040]/65 font-medium">
                            <MapPin size={11} className="text-[#C9956B]" />
                            {booking.city}
                          </span>
                        )}
                      </div>

                      <h2 className="text-sm sm:text-base font-bold text-[#0F3040] truncate">
                        {booking.title}
                      </h2>

                      <p className="text-xs text-[#0F3040]/70 flex items-center gap-1.5 font-medium">
                        <Calendar
                          size={13}
                          className="text-[#C9956B] shrink-0"
                        />
                        <span>{booking.dates}</span>
                      </p>

                      <p className="text-[11px] text-[#0F3040]/60 flex items-center gap-1.5">
                        <span
                          className={`size-1.5 rounded-full shrink-0 ${statusMeta.dot}`}
                        />
                        <span>
                          {booking.status_note || statusMeta.step}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2.5 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#ECE7DE] shrink-0">
                    <span className="font-serif text-base sm:text-lg font-bold text-[#0F3040]">
                      {booking.total_price}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full border ${statusMeta.badge}`}
                    >
                      <StatusIcon size={12} />
                      {statusMeta.label}
                    </span>

                    {canModify && (
                      <div className="flex items-center gap-2 pt-0.5">
                        <button
                          type="button"
                          onClick={() => openEditModal(booking)}
                          disabled={busyId === booking.id}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] text-[11px] font-bold text-[#0F3040] hover:border-[#C9956B] hover:bg-white transition disabled:opacity-50"
                        >
                          <Edit3 size={12} className="text-[#C9956B]" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openCancelModal(booking)}
                          disabled={busyId === booking.id}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 text-[11px] font-bold text-rose-700 hover:bg-rose-100 transition disabled:opacity-50"
                        >
                          <XCircle size={12} />
                          <span>
                            {busyId === booking.id ? "Cancelling..." : "Cancel"}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </section>
      </main>

      {/* Modern Edit Booking Modal */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F3040]/55 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white border border-[#ECE7DE] p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-[#ECE7DE] pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#ECE7DE] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C9956B]">
                  <Edit3 size={11} />
                  Edit Reservation
                </span>
                <h3 className="font-serif text-lg font-bold text-[#0F3040] mt-1.5">
                  {editingBooking.title}
                </h3>
                <p className="text-xs text-[#0F3040]/60">
                  Update your preferred dates or send a note to the partner.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingBooking(null)}
                className="p-2 rounded-xl text-[#0F3040]/60 hover:bg-[#FAF8F5] hover:text-[#0F3040] transition"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0F3040] mb-1.5">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-3.5 py-2.5 text-xs font-semibold text-[#0F3040] outline-none focus:border-[#C9956B] focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0F3040] mb-1.5">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    min={startDate || undefined}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-3.5 py-2.5 text-xs font-semibold text-[#0F3040] outline-none focus:border-[#C9956B] focus:bg-white transition"
                  />
                </div>
              </div>

              {!startDate && !endDate && (
                <div>
                  <label className="block text-xs font-bold text-[#0F3040] mb-1.5">
                    Dates / Schedule Label
                  </label>
                  <input
                    type="text"
                    value={customDatesText}
                    onChange={(e) => setCustomDatesText(e.target.value)}
                    placeholder="e.g. 2026-12-10 → 2026-12-14"
                    className="w-full rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-3.5 py-2.5 text-xs font-medium text-[#0F3040] outline-none focus:border-[#C9956B] focus:bg-white transition"
                  />
                </div>
              )}

              <div className="rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] px-3.5 py-2.5 flex items-center justify-between text-xs">
                <span className="text-[#0F3040]/60 font-medium">
                  Selected Dates:
                </span>
                <span className="font-bold text-[#0F3040]">
                  {buildUpdatedDatesString() || "Please pick a date"}
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F3040] mb-1.5">
                  Note for Partner (Optional)
                </label>
                <textarea
                  rows={3}
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  placeholder="Arrival time, pickup point, or special request..."
                  className="w-full rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-3.5 py-2.5 text-xs font-medium text-[#0F3040] outline-none focus:border-[#C9956B] focus:bg-white transition"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#ECE7DE]">
              <button
                type="button"
                onClick={() => setEditingBooking(null)}
                className="px-4 py-2.5 rounded-xl border border-[#ECE7DE] text-xs font-bold text-[#0F3040]/75 hover:bg-[#FAF8F5] transition"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                disabled={savingEdit || !buildUpdatedDatesString()}
                className="px-5 py-2.5 rounded-xl bg-[#0F3040] text-white text-xs font-bold hover:bg-[#0F3040]/90 disabled:opacity-50 transition"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modern Cancel Confirmation Modal */}
      {cancellingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F3040]/55 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl bg-white border border-[#ECE7DE] p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 border border-rose-200 text-rose-600">
                <AlertTriangle size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-lg font-bold text-[#0F3040]">
                  Cancel Reservation?
                </h3>
                <p className="text-xs text-[#0F3040]/65 mt-1 leading-relaxed">
                  You are about to cancel{" "}
                  <span className="font-bold text-[#0F3040]">
                    {cancellingBooking.title}
                  </span>{" "}
                  ({cancellingBooking.dates} • {cancellingBooking.total_price}).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCancellingBooking(null)}
                className="p-1.5 rounded-xl text-[#0F3040]/50 hover:bg-[#FAF8F5] transition"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-[#0F3040]">
                Reason for cancelling (Optional)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {CANCEL_REASONS.map((reason) => {
                  const selected = cancelReason === reason;
                  return (
                    <button
                      key={reason}
                      type="button"
                      onClick={() =>
                        setCancelReason(selected ? "" : reason)
                      }
                      className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition ${
                        selected
                          ? "bg-rose-600 text-white border-rose-600"
                          : "bg-[#FAF8F5] text-[#0F3040]/75 border-[#ECE7DE] hover:border-rose-300"
                      }`}
                    >
                      {reason}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#ECE7DE]">
              <button
                type="button"
                onClick={() => setCancellingBooking(null)}
                disabled={confirmingCancel}
                className="px-4 py-2.5 rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] text-xs font-bold text-[#0F3040] hover:bg-white transition"
              >
                Keep Booking
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                disabled={confirmingCancel}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-50 transition shadow-xs"
              >
                <XCircle size={14} />
                <span>
                  {confirmingCancel ? "Cancelling..." : "Yes, Cancel Booking"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}