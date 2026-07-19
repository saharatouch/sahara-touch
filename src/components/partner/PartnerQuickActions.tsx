import Link from "next/link";
import { ArrowRight, CalendarDays, CirclePlus, List } from "lucide-react";

const quickActions = [
  {
    title: "Add a listing",
    description: "Create a new experience for travelers to discover.",
    href: "/partner/listings/new",
    icon: CirclePlus,
  },
  {
    title: "Manage listings",
    description: "Review the services currently visible to travelers.",
    href: "/partner/listings",
    icon: List,
  },
  {
    title: "View bookings",
    description: "Prepare for incoming guest requests in one place.",
    href: "/partner/bookings",
    icon: CalendarDays,
  },
];

export default function PartnerQuickActions() {
  return (
    <section>
      <h2 className="text-xl font-semibold">Quick actions</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.href}
              href={action.href}
              className="group rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C9A96E]/50 hover:shadow-md"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#C9A96E]/15 text-[#9A6B3F]">
                <Icon className="size-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-semibold">{action.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {action.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#9A6B3F]">
                Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
