import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  CircleDollarSign,
  User,
} from "lucide-react";

import type { PartnerRecentBooking } from "@/types/dashboard";

type Props = {
  bookings: PartnerRecentBooking[];
};

function getStatusConfig(status: string) {
  switch (status.toLowerCase()) {
    case "confirmed":
      return {
        label: "Confirmed",
        className:
          "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
        icon: CheckCircle2,
      };

    case "cancelled":
    case "canceled":
      return {
        label: "Cancelled",
        className: "bg-rose-50 text-rose-700 border border-rose-200/60",
        icon: XCircle,
      };

    case "pending":
      return {
        label: "Pending",
        className:
          "bg-amber-50 text-amber-700 border border-amber-200/60",
        icon: Clock3,
      };

    case "completed":
      return {
        label: "Completed",
        className: "bg-sky-50 text-sky-700 border border-sky-200/60",
        icon: CheckCircle2,
      };

    default:
      return {
        label: status,
        className: "bg-gray-100 text-gray-700 border border-gray-200",
        icon: Clock3,
      };
  }
}

function formatDate(date: string) {
  if (!date) return "-";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
  }).format(new Date(date));
}

export default function PartnerRecentActivity({ bookings }: Props) {
  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#ECE7DE] py-12 text-center bg-[#FAF8F5]/50 p-4">
        <div className="flex size-11 items-center justify-center rounded-xl bg-white border border-[#ECE7DE] shadow-2xs text-[#C9956B]">
          <CalendarDays className="size-5" />
        </div>

        <h3 className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#16191D]">
          No bookings yet
        </h3>

        <p className="mt-1 max-w-xs text-[11px] text-gray-500 font-normal leading-relaxed">
          Your latest reservations will appear here once guests start booking.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-2 sm:mx-0">
      <div className="min-w-[600px] align-middle inline-block w-full">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#ECE7DE] text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-400">
              <th className="pb-2.5 px-2.5">Booking Ref</th>
              <th className="pb-2.5 px-2.5">Customer</th>
              <th className="pb-2.5 px-2.5">Dates</th>
              <th className="pb-2.5 px-2.5">Status</th>
              <th className="pb-2.5 px-2.5 text-right">Total</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#ECE7DE]/60 text-xs">
            {bookings.map((booking) => {
              const status = getStatusConfig(booking.status);
              const StatusIcon = status.icon;

              return (
                <tr
                  key={booking.id}
                  className="hover:bg-[#FAF8F5]/60 transition-colors duration-200 group"
                >
                  <td className="py-3 px-2.5 font-medium">
                    <p className="font-extrabold text-[#16191D] group-hover:text-[#C9956B] transition-colors text-[11px] sm:text-xs">
                      #{booking.booking_number}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {booking.nights}{" "}
                      {booking.nights === 1 ? "night" : "nights"}
                    </p>
                  </td>

                  <td className="py-3 px-2.5">
                    <div className="flex items-center gap-2">
                      <div className="size-6 rounded-full bg-[#16191D]/5 flex items-center justify-center text-[#16191D] text-[10px] font-bold shrink-0">
                        <User size={12} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#16191D] text-[11px] sm:text-xs">
                          {booking.customer?.full_name ?? "Guest"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-2.5 font-medium text-gray-700 text-[11px]">
                    <p>
                      {formatDate(booking.check_in)} → {formatDate(booking.check_out)}
                    </p>
                  </td>

                  <td className="py-3 px-2.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-extrabold tracking-wide uppercase ${status.className}`}
                    >
                      <StatusIcon className="size-2.5" />
                      {status.label}
                    </span>
                  </td>

                  <td className="py-3 px-2.5 text-right">
                    <div className="inline-flex items-center justify-end gap-1 font-black text-[#16191D] text-[11px] sm:text-xs">
                      <CircleDollarSign className="size-3 text-[#C9956B]" />
                      <span>
                        {booking.total_price.toLocaleString()}{" "}
                        <span className="text-[9px] text-gray-400 font-semibold">
                          {booking.currency}
                        </span>
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}