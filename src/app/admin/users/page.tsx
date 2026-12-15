import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import AdminUsersInteractiveList from "@/components/admin/AdminUsersInteractiveList";

export const metadata = {
  title: "Users & Partners | Sahara Touch Admin",
  description: "View travelers and business partners and manage account access.",
};

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams?: Promise<{ role?: string }>;
}) {
  const currentUser = await requireUser();

  if (currentUser.role !== "admin") {
    redirect("/");
  }

  const resolvedParams = searchParams ? await searchParams : {};
  const roleFilter =
    resolvedParams?.role === "client" || resolvedParams?.role === "partner"
      ? resolvedParams.role
      : "all";

  const supabase = await createClient();

  let query = supabase
    .from("profiles")
    .select(
      "id, full_name, email, phone, city, role, business_name, avatar_url, is_blocked, created_at"
    )
    .in("role", ["client", "partner"])
    .order("created_at", { ascending: false });

  if (roleFilter !== "all") {
    query = query.eq("role", roleFilter);
  }

  const { data: rows, error } = await query;

  if (error) {
    console.error("ADMIN USERS FETCH ERROR:", error.message);
  }

  const users = rows ?? [];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header className="pb-4 border-b border-[#ECE7DE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#B88256]">
            Admin Control
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F3040]">
            Clients & Partners
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Click any user or partner to inspect their email, phone number, and photo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <Link
            href="/admin/bookings"
            className="px-4 py-2 rounded-xl bg-white hover:bg-[#F8F7F4] border border-[#ECE7DE] text-xs font-semibold text-[#0F3040] transition"
          >
            All Bookings
          </Link>
          <div className="px-4 py-2 rounded-xl bg-white border border-[#ECE7DE] text-xs font-semibold text-stone-700">
            Showing: {users.length}
          </div>
        </div>
      </header>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { key: "all", label: "All Accounts", href: "/admin/users" },
          {
            key: "client",
            label: "Clients",
            href: "/admin/users?role=client",
          },
          {
            key: "partner",
            label: "Partners",
            href: "/admin/users?role=partner",
          },
        ].map((tab) => {
          const active = roleFilter === tab.key;
          return (
            <Link
              key={tab.key}
              href={tab.href}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                active
                  ? "bg-[#B88256] text-white border-[#B88256]"
                  : "bg-white text-stone-700 border-[#ECE7DE] hover:bg-[#F8F7F4]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <AdminUsersInteractiveList users={users} />
    </div>
  );
}