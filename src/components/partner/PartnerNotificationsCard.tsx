"use client";

import { useTransition } from "react";
import { Bell, CheckCheck } from "lucide-react";
import {
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "@/actions/notifications";

export interface PartnerNotificationItem {
  id: string;
  booking_id?: string | null;
  title: string;
  message: string;
  is_read: boolean;
  created_at?: string | null;
}

export default function PartnerNotificationsCard({
  notifications,
}: {
  notifications: PartnerNotificationItem[];
}) {
  const [isPending, startTransition] = useTransition();
  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-[#ECE7DE] shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ECE7DE]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#C9956B]/15 text-[#B88256] flex items-center justify-center">
            <Bell size={16} />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#16191D]">
              New Booking Notifications
            </h2>
            <p className="text-[11px] text-stone-500">
              {unreadCount > 0
                ? `${unreadCount} unread alert${unreadCount > 1 ? "s" : ""}`
                : "All caught up"}
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            disabled={isPending}
            onClick={() =>
              startTransition(async () => {
                await markAllNotificationsAsRead();
              })
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F8F7F4] hover:bg-stone-100 border border-stone-200 text-[11px] font-semibold text-stone-700 disabled:opacity-60 transition"
          >
            <CheckCheck size={13} />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <p className="text-xs text-stone-500 py-4 text-center">
          No booking notifications yet.
        </p>
      ) : (
        <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 rounded-2xl border flex items-start justify-between gap-3 transition ${
                item.is_read
                  ? "bg-[#F8F7F4]/60 border-stone-200/70 text-stone-600"
                  : "bg-[#C9956B]/10 border-[#C9956B]/40 text-[#16191D]"
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  {!item.is_read && (
                    <span className="w-2 h-2 rounded-full bg-[#B88256] shrink-0" />
                  )}
                  <p className="text-xs font-bold truncate">{item.title}</p>
                </div>
                <p className="text-xs leading-relaxed text-stone-700">
                  {item.message}
                </p>
              </div>

              {!item.is_read && (
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() =>
                    startTransition(async () => {
                      await markNotificationAsRead(item.id);
                    })
                  }
                  className="shrink-0 text-[11px] font-semibold text-[#B88256] hover:underline disabled:opacity-60"
                >
                  Read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}