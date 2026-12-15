import Link from "next/link";
import {
  Plus,
  Building2,
  CalendarDays,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

const actions = [
  {
    title: "Add Listing",
    description: "Create a new luxury stay or desert experience.",
    href: "/partner/listings/new",
    icon: Plus,
    primary: true,
  },
  {
    title: "My Listings",
    description: "Manage and edit your active portfolio.",
    href: "/partner/listings",
    icon: Building2,
    primary: false,
  },
  {
    title: "Bookings",
    description: "Track customer reservations & schedules.",
    href: "/partner/bookings",
    icon: CalendarDays,
    primary: false,
  },
  {
    title: "Messages",
    description: "Connect directly with incoming guests.",
    href: "/partner/messages",
    icon: MessageSquare,
    primary: false,
  },
];

export default function PartnerQuickActions() {
  return (
    <div className="grid gap-2.5 sm:gap-3">
      {actions.map((action) => {
        const Icon = action.icon;

        return (
          <Link
            key={action.href}
            href={action.href}
            className={`group relative overflow-hidden flex items-center justify-between p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border transition-all duration-300 active:scale-[0.99] ${
              action.primary
                ? "border-[#C9956B] bg-gradient-to-r from-[#C9956B] to-[#B8865E] text-white shadow-md shadow-[#C9956B]/20 hover:shadow-lg hover:shadow-[#C9956B]/30"
                : "border-[#ECE7DE] bg-[#FAF8F5] text-[#16191D] hover:bg-white hover:border-[#C9956B]/40 hover:shadow-sm"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-lg sm:rounded-xl transition-colors ${
                  action.primary
                    ? "bg-white/20 text-white"
                    : "bg-white border border-[#ECE7DE] text-[#C9956B] group-hover:bg-[#16191D] group-hover:text-white group-hover:border-[#16191D]"
                }`}
              >
                <Icon className="size-4" />
              </div>

              <div className="min-w-0">
                <h3
                  className={`text-[11px] sm:text-xs font-extrabold uppercase tracking-wider ${
                    action.primary ? "text-white" : "text-[#16191D]"
                  }`}
                >
                  {action.title}
                </h3>
                <p
                  className={`mt-0.5 truncate text-[11px] font-normal hidden sm:block ${
                    action.primary ? "text-white/80" : "text-gray-500"
                  }`}
                >
                  {action.description}
                </p>
              </div>
            </div>

            <div
              className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                action.primary
                  ? "text-white group-hover:translate-x-0.5"
                  : "text-gray-400 group-hover:text-[#C9956B] group-hover:translate-x-0.5"
              }`}
            >
              <ArrowUpRight className="size-3.5" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}