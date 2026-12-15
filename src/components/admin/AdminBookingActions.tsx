"use client";

import { useTransition, useState } from "react";
import { XCircle, CheckCircle2 } from "lucide-react";
import {
  updateBookingStatusAsAdmin,
  type AdminBookingStatus,
} from "@/actions/admin-bookings";

export default function AdminBookingActions({
  bookingId,
  currentStatus,
}: {
  bookingId: string;
  currentStatus: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleStatusChange = (nextStatus: AdminBookingStatus) => {
    setFeedback(null);
    startTransition(async () => {
      const res = await updateBookingStatusAsAdmin(bookingId, nextStatus);
      if (res?.error) {
        setFeedback(res.error);
      } else {
        setFeedback(`Status set to ${nextStatus}`);
      }
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-stone-100">
      {currentStatus !== "cancelled" && (
        <button
          type="button"
          disabled={isPending}
          onClick={() => handleStatusChange("cancelled")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-semibold text-red-700 disabled:opacity-60 transition"
        >
          <XCircle size={14} />
          <span>{isPending ? "Cancelling..." : "Cancel Booking"}</span>
        </button>
      )}

      {currentStatus !== "confirmed" && currentStatus !== "cancelled" && (
        <button
          type="button"
          disabled={isPending}
          onClick={() => handleStatusChange("confirmed")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F8F7F4] hover:bg-stone-100 border border-stone-200 text-xs font-semibold text-[#181A1F] disabled:opacity-60 transition"
        >
          <CheckCircle2 size={14} className="text-[#B88256]" />
          <span>Confirm</span>
        </button>
      )}

      {feedback && (
        <span className="text-xs text-stone-600 font-medium">{feedback}</span>
      )}
    </div>
  );
}