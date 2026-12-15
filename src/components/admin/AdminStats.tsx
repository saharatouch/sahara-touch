type StatsProps = {
  stats?: {
    totalListings?: number;
    pendingListings?: number;
    activeBookings?: number;
    totalRevenue?: number;
  };
};

export default function AdminStats({ stats }: StatsProps) {
  const cards = [
    {
      label: "Total Listings",
      value: stats?.totalListings ?? 12,
      subtext: "+2 added this week",
      color: "text-[#0F3040]",
      badge: "🏨 Properties",
    },
    {
      label: "Pending Approval",
      value: stats?.pendingListings ?? 3,
      subtext: "Requires review",
      color: "text-[#C9956B]",
      badge: "⏳ Action Needed",
    },
    {
      label: "Active Bookings",
      value: stats?.activeBookings ?? 28,
      subtext: "Across 4 cities",
      color: "text-[#0F3040]",
      badge: "📅 Bookings",
    },
    {
      label: "Total Revenue",
      value: `${(stats?.totalRevenue ?? 45800).toLocaleString()} MAD`,
      subtext: "This month",
      color: "text-emerald-700",
      badge: "💳 Revenue",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, i) => (
        <div
          key={i}
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ECE7DE] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                {card.label}
              </span>
              <span className="rounded-full bg-[#FDFBF7] px-2.5 py-1 text-[11px] font-bold text-gray-600 border border-[#ECE7DE]">
                {card.badge}
              </span>
            </div>
            <p className={`mt-4 font-serif text-3xl font-bold ${card.color}`}>
              {card.value}
            </p>
          </div>
          <p className="mt-3 text-xs text-gray-500 font-medium">{card.subtext}</p>
        </div>
      ))}
    </div>
  );
}