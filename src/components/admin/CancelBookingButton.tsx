"use client";

import { useTransition, useState } from "react";
import { XCircle } from "lucide-react";
import { cancelBookingAsAdmin } from "@/actions/admin-bookings";

export default function CancelBookingButton({
  bookingId,
  status,
}: {
  bookingId: string;
  status: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);

  if (status === "cancelled") {
    return null;
  }

  return (
    <div className="flex items-center gap-3 pt-3 border-t border-stone-100">
      <button
        type="button"
        disabled={isPending}
        onClick={() => {
          setMsg(null);
          startTransition(async () => {
            const res = await cancelBookingAsAdmin(bookingId);
            if (res?.error) {
              setMsg(res.error);
            } else {
              setMsg("Booking cancelled");
            }
          });
        }}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-semibold text-red-700 disabled:opacity-60 transition"
      >
        <XCircle size={14} />
        <span>{isPending ? "Cancelling..." : "Cancel Booking"}</span>
      </button>

      {msg && <span className="text-xs text-stone-600 font-medium">{msg}</span>}
    </div>
  );
}