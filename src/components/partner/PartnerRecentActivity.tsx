import { CalendarDays, MessageSquareText, Star } from "lucide-react";

const activities = [
  {
    title: "Your dashboard is ready",
    description: "Use this space to keep your tourism services organised.",
    icon: CalendarDays,
  },
  {
    title: "Keep your listings up to date",
    description: "Accurate photos and details help travelers book with confidence.",
    icon: MessageSquareText,
  },
  {
    title: "Reviews will appear here",
    description: "Guest feedback will be available once reviews are enabled.",
    icon: Star,
  },
];

export default function PartnerRecentActivity() {
  return (
    <section className="rounded-2xl border bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h2 className="text-xl font-semibold">Recent activity</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          A preview of updates that will appear in your workspace.
        </p>
      </div>

      <ul className="mt-5 divide-y divide-border">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <li key={activity.title} className="flex gap-3 py-4 first:pt-0 last:pb-0">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-[#9A6B3F]">
                <Icon className="size-4" aria-hidden />
              </div>
              <div>
                <h3 className="text-sm font-semibold">{activity.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {activity.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
