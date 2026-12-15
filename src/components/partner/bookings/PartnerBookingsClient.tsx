"use client";

import { useState } from "react";
import { 
  Calendar, 
  User, 
  CheckCircle2, 
  XCircle, 
  Phone, 
  Building2,
  CalendarDays
} from "lucide-react";
import { updateBookingStatusAction } from "@/actions/bookings";

type BookingStatus = "pending" | "confirmed" | "checked_in" | "completed" | "cancelled";

interface PartnerBookingsClientProps {
  initialBookings: any[];
}

export default function PartnerBookingsClient({
  initialBookings,
}: PartnerBookingsClientProps) {
  const [bookings, setBookings] = useState<any[]>(initialBookings);
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function handleStatusChange(bookingId: string, newStatus: BookingStatus) {
    setLoadingId(bookingId);
    try {
      const res = await updateBookingStatusAction(bookingId, newStatus);
      if (res.success) {
        setBookings((prev) =>
          prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
        );
      } else {
        alert(res.error || "An error occurred during update.");
      }
    } catch (err) {
      console.error(err);
      alert("Connection error.");
    } finally {
      setLoadingId(null);
    }
  }

  const filteredBookings = selectedStatus === "all"
    ? bookings
    : bookings.filter((b) => b.status === selectedStatus);

  const statusBadges: Record<string, { label: string; style: string }> = {
    pending: { label: "Pending", style: "bg-amber-100 text-amber-800 border-amber-200" },
    confirmed: { label: "Confirmed", style: "bg-emerald-100 text-emerald-800 border-emerald-200" },
    checked_in: { label: "In Progress", style: "bg-blue-100 text-blue-800 border-blue-200" },
    completed: { label: "Completed", style: "bg-gray-100 text-gray-700 border-gray-200" },
    cancelled: { label: "Cancelled", style: "bg-rose-100 text-rose-800 border-rose-200" },
  };

  return (
    <div className="space-y-6">
      {/* Tabs Filter */}
      <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 pb-4">
        {[
          { id: "all", label: "All Bookings" },
          { id: "pending", label: "Pending" },
          { id: "confirmed", label: "Confirmed" },
          { id: "cancelled", label: "Cancelled" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedStatus(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              selectedStatus === tab.id
                ? "bg-[#2C323A] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Empty State matching your design */}
      {filteredBookings.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <CalendarDays className="h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-base font-semibold text-gray-900">
            No bookings found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            You don't have any guest requests for this status yet.
          </p>
        </div>
      )}

      {/* Bookings List */}
      <div className="grid gap-6">
        {filteredBookings.map((booking) => {
          const guest = booking.booking_guests?.[0] || {};
          const statusInfo = statusBadges[booking.status] || {
            label: booking.status,
            style: "bg-gray-100 text-gray-700",
          };

          return (
            <div
              key={booking.id}
              className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-4 md:flex-row md:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#C9956B]">
                    <Building2 size={20} />
                  </span>
                  <div>
                    <h3 className="font-bold text-[#2C323A]">
                      {booking.listings?.title || "Listing"}
                    </h3>
                    <p className="text-xs font-medium text-gray-400">
                      Booking Ref: <span className="font-semibold text-gray-600">{booking.booking_number}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusInfo.style}`}>
                    {statusInfo.label}
                  </span>
                  <span className="text-lg font-extrabold text-[#C9956B]">
                    {booking.total_price} {booking.currency || "MAD"}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {/* Dates */}
                <div className="flex items-start gap-2.5 text-xs text-gray-600">
                  <Calendar size={16} className="mt-0.5 shrink-0 text-[#C9956B]" />
                  <div>
                    <p className="font-semibold text-[#2C323A]">Stay Period</p>
                    <p className="mt-0.5">From {booking.check_in} to {booking.check_out}</p>
                    <p className="text-[#C9956B] font-medium mt-0.5">{booking.nights} night(s)</p>
                  </div>
                </div>

                {/* Guest Info */}
                <div className="flex items-start gap-2.5 text-xs text-gray-600">
                  <User size={16} className="mt-0.5 shrink-0 text-[#C9956B]" />
                  <div>
                    <p className="font-semibold text-[#2C323A]">Guest</p>
                    <p className="mt-0.5 font-medium">{guest.full_name || "Sahara Touch Guest"}</p>
                    {guest.phone && (
                      <p className="flex items-center gap-1 text-gray-500 mt-0.5">
                        <Phone size={12} /> {guest.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-start sm:justify-end gap-2 lg:col-span-1">
                  {booking.status === "pending" && (
                    <>
                      <button
                        onClick={() => handleStatusChange(booking.id, "confirmed")}
                        disabled={loadingId === booking.id}
                        className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                      >
                        <CheckCircle2 size={14} /> Accept
                      </button>

                      <button
                        onClick={() => handleStatusChange(booking.id, "cancelled")}
                        disabled={loadingId === booking.id}
                        className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                      >
                        <XCircle size={14} /> Decline
                      </button>
                    </>
                  )}

                  {booking.status === "confirmed" && (
                    <button
                      onClick={() => handleStatusChange(booking.id, "checked_in")}
                      disabled={loadingId === booking.id}
                      className="flex items-center gap-1.5 rounded-xl bg-[#2C323A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-black disabled:opacity-50"
                    >
                      Mark as Arrived
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}